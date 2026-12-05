import { useEffect, useRef } from "react";
import { gsap } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function CursorHalo() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const { motionOn } = useMotionPreferences();

  useEffect(() => {
    if (!motionOn || window.matchMedia("(pointer: coarse)").matches) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2.out" });
    let visible = false;

    const onMove = (event) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.3, overwrite: true });
      }
      ringX(event.clientX);
      ringY(event.clientY);
      dotX(event.clientX);
      dotY(event.clientY);
    };

    const onOver = (event) => {
      const interactive = event.target.closest("a, button, [role='button'], input, textarea, select");
      gsap.to(ring, {
        scale: interactive ? 2.15 : 1,
        borderColor: interactive ? "rgba(239,68,68,0.78)" : "rgba(255,212,59,0.62)",
        duration: 0.32,
        overwrite: true,
      });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.25, overwrite: true });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [motionOn]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" aria-hidden="true">
      <span ref={ringRef} className="absolute left-0 top-0 h-9 w-9 rounded-full border border-accent/60 mix-blend-screen" />
      <span ref={dotRef} className="absolute left-0 top-0 h-1 w-1 rounded-full bg-accent shadow-[0_0_14px_rgba(255,212,59,0.8)]" />
    </div>
  );
}
