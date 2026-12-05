import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { X, Search, Sparkles, ArrowUpRight, Mail } from "lucide-react";
import { routes } from "../data/nav";
import { site } from "../data/site";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { cn } from "../utils/cn";

export function MobileNav({ open, onClose, onOpenCommand }) {
  const { motionOn, userEnabled, osReduced, setUserEnabled } = useMotionPreferences();
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    previousFocus.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      if (previousFocus.current instanceof HTMLElement) previousFocus.current.focus();
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button
        type="button"
        className="mobile-scrim absolute inset-0 cursor-default bg-obsidian/80 backdrop-blur-md"
        onClick={onClose}
        aria-label="Close menu"
        tabIndex={-1}
      />

      <div className="mobile-panel absolute inset-y-0 left-0 flex w-[min(390px,92vw)] flex-col border-r border-hair bg-[#0c0e12]">
        <div className="flex items-start justify-between gap-4 border-b border-hair px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="relative grid h-9 w-9 shrink-0 place-items-center">
              <span className="absolute inset-0 rotate-45 border border-accent/40" aria-hidden="true" />
              <span className="font-mono text-[9px] font-bold tracking-[0.08em] text-accent">{site.initials}</span>
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.02em] text-warm">{site.brand}</p>
              <p className="mono-label mt-1 text-[8px]">{site.tagline}</p>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="Close menu"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Sections" className="hide-scrollbar flex-1 overflow-y-auto px-5 py-4">
          {routes.map((route, index) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === "/"}
              onClick={onClose}
              style={{ animationDelay: `${80 + index * 32}ms` }}
              className={({ isActive }) =>
                cn(
                  "mobile-item group flex items-baseline gap-3 border-b border-hair py-3.5 transition-colors",
                  isActive ? "text-accent" : "text-muted hover:text-warm",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cn("font-mono text-[9px] tracking-[0.14em]", isActive ? "text-accent" : "text-dim")}>
                    {route.index}
                  </span>
                  <span className="font-display text-[1.55rem] font-medium leading-none tracking-[-0.03em]">
                    {route.label}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className={cn(
                      "ml-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                      isActive ? "text-accent" : "text-dim",
                    )}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-1 border-t border-hair px-5 py-4">
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex w-full items-center gap-3 py-2.5 text-left text-sm text-muted transition-colors hover:text-warm"
          >
            <Search size={15} className="text-accent" aria-hidden="true" />
            <span>Open command palette</span>
            <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.16em] text-dim">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={() => setUserEnabled((value) => !value)}
            className="flex w-full items-center gap-3 py-2.5 text-left text-sm text-muted transition-colors hover:text-warm"
          >
            <Sparkles size={15} className={motionOn ? "text-accent" : ""} aria-hidden="true" />
            <span>{osReduced ? "Motion reduced by system" : userEnabled ? "Turn motion off" : "Turn motion on"}</span>
            <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
              {osReduced ? "OS" : motionOn ? "On" : "Off"}
            </span>
          </button>

          <div className="flex items-center gap-2 border-t border-hair pt-4">
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="GitHub profile"
            >
              <GithubIcon size={14} />
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={14} />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="Email"
            >
              <Mail size={14} />
            </a>
            <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
              {site.university}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
