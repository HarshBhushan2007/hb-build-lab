import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

const LabScene = lazy(() => import("../three/LabScene.jsx"));

const symbols = ["{ }", "</>", "=>", "npm", "git", "[]", "&&", "API", "0x"];

export function AmbientBackground() {
  const { motionOn } = useMotionPreferences();
  const location = useLocation();
  const [enable3d, setEnable3d] = useState(false);

  useEffect(() => {
    if (!motionOn) {
      setEnable3d(false);
      return undefined;
    }
    const media = window.matchMedia("(min-width: 900px)");
    const onSize = () => setEnable3d(media.matches);
    onSize();
    media.addEventListener("change", onSize);
    return () => media.removeEventListener("change", onSize);
  }, [motionOn]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-obsidian" />
      <div className="grid-floor absolute inset-0 opacity-80" />
      <div className="drift absolute -left-40 top-10 h-96 w-96 rounded-full bg-accent/[0.045] blur-[120px]" />
      <div className="drift-reverse absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-signal/[0.035] blur-[120px]" />

      {motionOn ? (
        <div className="absolute inset-0 overflow-hidden opacity-[0.14]">
          <div className="marquee-track flex w-max gap-16 whitespace-nowrap font-mono text-xs text-warm">
            {[...symbols, ...symbols].map((symbol, i) => (
              <span key={`${symbol}-${i}`} className="py-8">{symbol}</span>
            ))}
          </div>
          <div className="marquee-track absolute bottom-8 flex w-max gap-20 whitespace-nowrap font-mono text-xs text-warm" style={{ animationDirection: "reverse" }}>
            {[...symbols, ...symbols].map((symbol, i) => (
              <span key={`${symbol}-rev-${i}`} className="py-4">{symbol}</span>
            ))}
          </div>
        </div>
      ) : null}

      {enable3d ? (
        <Suspense fallback={null}>
          <LabScene key={location.pathname === "/admin" ? "admin" : "public"} />
        </Suspense>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
    </div>
  );
}
