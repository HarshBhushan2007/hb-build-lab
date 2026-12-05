import { useLayoutEffect, useRef } from "react";
import { gsap } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

const paths = [
  {
    d: "M-80 660 C 180 520, 330 840, 620 650 S 1040 490, 1500 700",
    stroke: "rgba(255,212,59,0.28)",
    width: 1.2,
    offset: 0,
  },
  {
    d: "M-120 760 C 170 610, 390 900, 700 720 S 1120 570, 1520 760",
    stroke: "rgba(239,68,68,0.22)",
    width: 1,
    offset: -26,
  },
  {
    d: "M-120 570 C 210 460, 410 700, 700 560 S 1120 380, 1540 560",
    stroke: "rgba(245,243,237,0.12)",
    width: 0.8,
    offset: -52,
  },
];

export function WaveField() {
  const ref = useRef(null);
  const { motionOn } = useMotionPreferences();

  useLayoutEffect(() => {
    if (!motionOn || !ref.current) return undefined;

    const context = gsap.context(() => {
      const lines = gsap.utils.toArray("[data-wave-path]");
      lines.forEach((line, index) => {
        gsap.to(line, {
          strokeDashoffset: "-=160",
          duration: 16 + index * 5,
          repeat: -1,
          ease: "none",
        });
      });

      gsap.fromTo(
        "[data-wave-group]",
        { y: 28, scale: 1.02 },
        {
          y: -48,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
          },
        },
      );
    }, ref);

    return () => context.revert();
  }, [motionOn]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        data-wave-group
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        {paths.map((path, index) => (
          <path
            key={index}
            data-wave-path
            d={path.d}
            fill="none"
            vectorEffect="non-scaling-stroke"
            stroke={path.stroke}
            strokeWidth={path.width}
            strokeDasharray="1 13"
            strokeDashoffset={path.offset}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}
