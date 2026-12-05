import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";

const MotionContext = createContext(null);

export function MotionProvider({ children }) {
  const [osReduced, setOsReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [userEnabled, setUserEnabled] = useState(() => {
    if (typeof window === "undefined") return true;
    const stored = window.localStorage.getItem("hb.motion");
    return stored === null ? true : stored === "on";
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setOsReduced(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("hb.motion", userEnabled ? "on" : "off");
  }, [userEnabled]);

  const value = useMemo(() => {
    const motionOn = userEnabled && !osReduced;
    const reason = osReduced ? "os" : userEnabled ? "user" : "user-off";
    return { osReduced, userEnabled, setUserEnabled, motionOn, reason };
  }, [osReduced, userEnabled]);

  useEffect(() => {
    document.documentElement.dataset.motion = value.motionOn ? "on" : "off";
  }, [value.motionOn]);

  return createElement(MotionContext.Provider, { value }, children);
}

export function useMotionPreferences() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error("useMotionPreferences must be used within MotionProvider");
  return ctx;
}
