import { useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

/**
 * Animates a number once it scrolls into view. With motion disabled the final
 * value is rendered immediately, so the content is never hidden.
 */
export function CountUp({ to, decimals = 0, className }) {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (!motionOn) {
      el.textContent = to.toFixed(decimals);
      return undefined;
    }

    const state = { value: 0 };

    const context = gsap.context(() => {
      gsap.to(state, {
        value: to,
        duration: 1.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 94%",
          once: true,
        },
        onUpdate: () => {
          if (ref.current) ref.current.textContent = state.value.toFixed(decimals);
        },
      });
    }, ref);

    return () => context.revert();
  }, [to, decimals, motionOn]);

  return (
    <span ref={ref} className={className}>
      {to.toFixed(decimals)}
    </span>
  );
}
