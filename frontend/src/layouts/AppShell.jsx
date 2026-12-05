import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AmbientBackground } from "../components/AmbientBackground";
import { Sidebar } from "../components/Sidebar";
import { MobileNav } from "../components/MobileNav";
import { CommandPalette } from "../components/CommandPalette";
import { SiteFooter } from "../components/SiteFooter";
import { SmoothScroll } from "../components/SmoothScroll";
import { ScrollProgress } from "../components/ScrollProgress";
import { CursorHalo } from "../components/CursorHalo";
import { BootSequence } from "../components/BootSequence";
import { RouteSweep } from "../components/RouteSweep";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { useCommandPalette } from "../hooks/useCommandPalette";
import { site } from "../data/site";

export function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isAdmin = location.pathname.startsWith("/admin");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open, setOpen } = useCommandPalette();
  const { motionOn, userEnabled, osReduced, setUserEnabled } = useMotionPreferences();
  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian text-warm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-accent focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>

      <AmbientBackground />
      <SmoothScroll />
      <ScrollProgress />
      <CursorHalo />
      <BootSequence />
      {!firstRender.current && motionOn ? <RouteSweep key={location.pathname} /> : null}

      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          onOpenCommand={() => setOpen(true)}
          motionOn={motionOn}
          userEnabled={userEnabled}
          osReduced={osReduced}
          onToggleMotion={() => setUserEnabled((v) => !v)}
        />

        <MobileNav
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          onOpenCommand={() => {
            setMobileOpen(false);
            setOpen(true);
          }}
        />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-[92px]">
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-hair bg-obsidian/80 px-4 py-3 backdrop-blur-xl lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="group flex items-center gap-2.5 text-left"
            >
              <span className="relative grid h-8 w-8 shrink-0 place-items-center">
                <span className="absolute inset-0 rotate-45 border border-accent/30 transition-colors group-hover:border-accent/70" aria-hidden="true" />
                <span className="font-mono text-[9px] font-bold tracking-[0.08em] text-accent">HB</span>
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-[13px] font-semibold tracking-[0.02em] text-warm">
                  {site.name}
                </span>
                <span className="mono-label block text-[8px]">The Build Lab</span>
              </span>
              <span className="sr-only">Open navigation menu</span>
            </button>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Open command palette"
              >
                <span className="font-mono text-[9px] tracking-[-0.05em]">/</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="grid h-9 w-11 place-items-center border border-hair text-warm transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Open navigation menu"
              >
                <span className="flex flex-col gap-[3px]" aria-hidden="true">
                  <span className="block h-px w-4 bg-current" />
                  <span className="block h-px w-4 bg-current" />
                  <span className="block h-px w-2.5 bg-current" />
                </span>
              </button>
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className={
              isHome
                ? "flex-1 focus:outline-none"
                : "flex-1 px-5 pb-24 pt-12 focus:outline-none sm:px-8 sm:pt-16 lg:px-14 lg:pt-20"
            }
          >
            <Outlet />
          </main>

          {!isAdmin ? <SiteFooter /> : null}
        </div>
      </div>

      <CommandPalette open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
