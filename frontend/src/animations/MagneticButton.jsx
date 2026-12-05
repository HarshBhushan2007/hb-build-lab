import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { cn } from "../utils/cn";

export function MagneticButton({ children, className, onClick, title, "aria-label": ariaLabel }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const reduced = useReducedMotion();
  const { motionOn } = useMotionPreferences();

  function onMove(event) {
    if (!motionOn || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn("grid h-10 w-10 place-items-center rounded-full border border-hair bg-warm/[0.03] text-muted transition-colors hover:border-accent/50 hover:text-accent", className)}
    >
      {children}
    </motion.button>
  );
}
