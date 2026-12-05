import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const barRef = useRef(null);
  const numberRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (numberRef.current) numberRef.current.textContent = String(Math.round(progress * 100)).padStart(2, "0");
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70]" aria-hidden="true">
      <div className="h-[2px] w-full bg-warm/[0.04]">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent via-accent to-signal" />
      </div>
      <div className="absolute right-4 top-3 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-dim xl:flex">
        <span>Scroll</span>
        <span ref={numberRef} className="text-accent">00</span>
      </div>
    </div>
  );
}
