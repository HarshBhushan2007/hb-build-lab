import { useLayoutEffect, useRef } from "react";
import { gsap } from "../animations/gsap";
import { site } from "../data/site";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function RouteSweep() {
  const rootRef = useRef(null);
  const { motionOn } = useMotionPreferences();

  useLayoutEffect(() => {
    if (!motionOn || !rootRef.current) return undefined;

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.inOut" } })
        .fromTo("[data-sweep-label]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0)
        .fromTo("[data-sweep-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.45 }, 0.04)
        .to("[data-sweep-label]", { autoAlpha: 0, y: -8, duration: 0.2 }, 0.3)
        .to(rootRef.current, { yPercent: -100, duration: 0.62 }, 0.24);
    }, rootRef);

    return () => context.revert();
  }, [motionOn]);

  if (!motionOn) return null;

  return (
    <div ref={rootRef} className="route-sweep bg-obsidian" aria-hidden="true">
      <div className="grid-floor absolute inset-0 opacity-70" />
      <div className="absolute left-0 top-0 h-full w-px bg-accent/40" />
      <div className="absolute bottom-0 right-0 h-full w-px bg-signal/30" />
      <div className="relative flex h-full flex-col justify-between px-6 py-6 sm:px-10 sm:py-8">
        <p data-sweep-label className="mono-label text-accent">{site.brand}</p>
        <div>
          <div className="h-px w-full bg-warm/10">
            <div data-sweep-rule className="h-full origin-left bg-gradient-to-r from-accent to-signal" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <p data-sweep-label className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">Routing interface</p>
            <p data-sweep-label className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">HB / 01</p>
          </div>
        </div>
      </div>
    </div>
  );
}
