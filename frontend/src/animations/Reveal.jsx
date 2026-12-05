import { createElement, useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

/**
 * Shared GSAP scroll-reveal primitive.
 * The original API is preserved so pages do not need to know how motion works.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  as = "div",
  start = "top 88%",
  duration = 0.9,
  once = true,
}) {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();
  const Tag = typeof as === "string" ? as : "div";

  useLayoutEffect(() => {
    if (!motionOn || !ref.current) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            once,
          },
        },
      );
    }, ref);

    return () => context.revert();
  }, [delay, duration, motionOn, once, start, y]);

  return createElement(Tag, { ref, className }, children);
}
