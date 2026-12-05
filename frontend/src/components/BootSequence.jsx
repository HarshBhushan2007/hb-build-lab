import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { site } from "../data/site";

const BOOT_KEY = "hb.booted";

export function BootSequence() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(BOOT_KEY) !== "1";
    } catch {
      return true;
    }
  });
  const { motionOn } = useMotionPreferences();

  useEffect(() => {
    if (!visible) return undefined;
    if (!motionOn) {
      try {
        window.sessionStorage.setItem(BOOT_KEY, "1");
      } catch {
        // Storage can be unavailable in strict privacy modes.
      }
      setVisible(false);
      return undefined;
    }
    return undefined;
  }, [motionOn, visible]);

  useLayoutEffect(() => {
    if (!visible || !motionOn || !rootRef.current) return undefined;

    const finish = () => {
      try {
        window.sessionStorage.setItem(BOOT_KEY, "1");
      } catch {
        // Storage can be unavailable in strict privacy modes.
      }
      setVisible(false);
    };

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" }, onComplete: finish });
      timeline
        .set(rootRef.current, { display: "flex" })
        .fromTo("[data-boot-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0)
        .fromTo("[data-boot-word]", { yPercent: 115 }, { yPercent: 0, duration: 0.85, stagger: 0.08 }, 0.1)
        .fromTo("[data-boot-meta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08 }, 0.36)
        .to("[data-boot-count]", { textContent: "100", duration: 0.9, snap: { textContent: 1 }, ease: "none" }, 0.1)
        .to(rootRef.current, { yPercent: -100, duration: 0.78, ease: "expo.inOut" }, 1.12)
        .set(rootRef.current, { display: "none" });
    }, rootRef);

    return () => context.revert();
  }, [motionOn, visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[120] hidden overflow-hidden bg-obsidian"
      aria-hidden="true"
    >
      <div className="grid-floor absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="absolute left-1/2 top-1/2 h-[50vw] w-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.035] blur-[120px]" />

      <div className="relative flex h-full flex-col justify-between px-6 py-6 sm:px-10 sm:py-8">
        <div className="flex items-start justify-between gap-6">
          <p className="mono-label text-accent">HB / system initialisation</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
            lab build <span data-boot-count>00</span>
          </p>
        </div>

        <div className="mx-auto w-full max-w-4xl">
          <div className="overflow-hidden">
            <p data-boot-word className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.08em]">
              THINK.
            </p>
          </div>
          <div className="overflow-hidden">
            <p data-boot-word className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.08em] text-accent">
              ENGINEER.
            </p>
          </div>
          <div className="overflow-hidden">
            <p data-boot-word className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.08em] text-outline">
              BUILD.
            </p>
          </div>
        </div>

        <div>
          <div className="h-px w-full bg-warm/10">
            <div data-boot-rule className="h-full origin-left bg-gradient-to-r from-accent via-accent to-signal" />
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div data-boot-meta>
              <p className="font-display text-sm font-semibold tracking-[0.08em] text-warm">{site.brand}</p>
              <p className="mono-label mt-1 text-dim">{site.tagline}</p>
            </div>
            <p data-boot-meta className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
              Loading visual systems
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
