import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { Panel } from "./ui/Panel";
import { cn } from "../utils/cn";

export function SkillCard({ item, department }) {
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const panelId = useId();
  const reduced = useReducedMotion();
  const { motionOn } = useMotionPreferences();

  function onMove(e) {
    if (!motionOn || reduced || window.matchMedia("(hover: none)").matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 7, y: px * 7 });
  }

  return (
    <Panel hover className="h-full overflow-hidden">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, scale: open ? 1.01 : 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        style={{ transformStyle: "preserve-3d", perspective: 700 }}
        className="h-full"
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="w-full p-5 text-left"
        >
          <span className="flex items-start justify-between gap-3">
            <span>
              <span className="mono-label">{department}</span>
              <span className="mt-3 block font-display text-lg font-semibold tracking-[-0.02em]">{item.name}</span>
            </span>
            <ChevronDown
              size={16}
              className={cn("mt-1 shrink-0 text-dim transition-transform duration-300", open && "rotate-180 text-accent")}
              aria-hidden="true"
            />
          </span>
          <span className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
            <span className="h-px w-4 bg-hair" aria-hidden="true" />
            {open ? "Close detail" : "View evidence"}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-hair px-5 py-4">
                <p className="text-sm leading-6 text-muted">{item.overview}</p>

                {item.evidence ? (
                  <div className="mt-4 rounded-lg border border-hair bg-obsidian/40 p-4">
                    <p className="mono-label flex items-center gap-2 text-accent">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                      Where it is used
                    </p>
                    <p className="mt-2 text-xs leading-5 text-muted">{item.evidence}</p>
                  </div>
                ) : null}

                {item.related ? (
                  <Link
                    to={item.related.to}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-warm"
                  >
                    {item.related.label} <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </Panel>
  );
}
