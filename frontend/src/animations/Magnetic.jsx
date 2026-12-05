import { useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { cn } from "../utils/cn";

/**
 * Wraps a control with a subtle magnetic pull on fine-pointer devices.
 * Layout, focus and keyboard behaviour are untouched.
 */
export function Magnetic({ children, strength = 0.24, className }) {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia("(pointer: coarse)").matches) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      xTo((event.clientX - rect.left - rect.width / 2) * strength);
      yTo((event.clientY - rect.top - rect.height / 2) * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [motionOn, strength]);

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}
