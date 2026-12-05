import { createElement, useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

/**
 * Accessible word-level reveal: the visible words are decorative spans, while
 * the parent element exposes the complete label to assistive technology.
 */
export function SplitText({
  text,
  as = "span",
  className = "",
  delay = 0,
  stagger = 0.045,
  start = "top 88%",
  once = true,
}) {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();
  const Tag = typeof as === "string" ? as : "span";
  const words = String(text).split(/\s+/).filter(Boolean);

  useLayoutEffect(() => {
    if (!motionOn || !ref.current) return undefined;

    const context = gsap.context(() => {
      const targets = ref.current.querySelectorAll("[data-split-word]");
      gsap.fromTo(
        targets,
        { yPercent: 118, rotate: 2.5 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.05,
          delay,
          stagger,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            once,
          },
        },
      );
    }, ref);

    return () => context.revert();
  }, [delay, motionOn, once, stagger, start, text]);

  return createElement(
    Tag,
    { ref, className, "aria-label": text },
    words.map((word, index) => (
      <span
        key={`${word}-${index}`}
        className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
        aria-hidden="true"
      >
        <span data-split-word className="inline-block will-change-transform">
          {word}
        </span>
      </span>
    )),
  );
}
