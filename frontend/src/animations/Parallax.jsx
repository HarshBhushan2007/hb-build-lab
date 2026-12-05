import { useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function Parallax({ children, className = "", speed = 0.12, rotate = 0 }) {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();

  useLayoutEffect(() => {
    if (!motionOn || !ref.current) return undefined;

    const tween = gsap.fromTo(
      ref.current,
      { yPercent: -speed * 42, rotate: -rotate },
      {
        yPercent: speed * 42,
        rotate,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [motionOn, rotate, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
