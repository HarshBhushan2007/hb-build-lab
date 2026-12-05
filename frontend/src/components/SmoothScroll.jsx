import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function SmoothScroll() {
  const { pathname } = useLocation();
  const { motionOn } = useMotionPreferences();

  useEffect(() => {
    if (!motionOn) return undefined;

    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.1,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motionOn]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(refresh);
  }, [pathname]);

  return null;
}
