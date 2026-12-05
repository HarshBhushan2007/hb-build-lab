import { motion, useReducedMotion } from "framer-motion";
import { useMotionPreferences } from "../../hooks/useMotionPreferences";

export function PageTransition({ children }) {
  const { motionOn } = useMotionPreferences();
  const prefersReduced = useReducedMotion();

  if (!motionOn || prefersReduced) {
    return <div className="min-h-full">{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-full"
    >
      {children}
    </motion.div>
  );
}
