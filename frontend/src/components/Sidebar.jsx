import { NavLink } from "react-router-dom";
import {
  Home,
  User,
  Boxes,
  FlaskConical,
  Cpu,
  Award,
  Terminal,
  FileText,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import { routes } from "../data/nav";
import { site } from "../data/site";
import { cn } from "../utils/cn";

const iconMap = {
  home: Home,
  user: User,
  boxes: Boxes,
  flask: FlaskConical,
  cpu: Cpu,
  award: Award,
  terminal: Terminal,
  file: FileText,
  mail: Mail,
};

function RailButton({ label, onClick, active, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "group relative grid h-10 w-10 place-items-center transition-colors",
        active ? "text-accent" : "text-dim hover:text-warm",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap border border-hair bg-[#0c0e12] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-warm opacity-0 shadow-[0_18px_40px_-24px_rgba(0,0,0,1)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </button>
  );
}

export function Sidebar({ onOpenCommand, motionOn, userEnabled, osReduced, onToggleMotion }) {
  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 hidden w-[92px] flex-col border-r border-hair bg-obsidian/75 backdrop-blur-xl lg:flex"
      aria-label="Primary navigation"
    >
      <div className="flex h-24 shrink-0 flex-col items-center justify-center gap-2 border-b border-hair">
        <NavLink
          to="/"
          aria-label={`${site.name} — home`}
          className="group relative grid h-11 w-11 place-items-center"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rotate-45 border border-accent/35 bg-accent/[0.03] transition-all duration-300 group-hover:rotate-[135deg] group-hover:border-accent/80"
          />
          <span className="relative font-display text-[12px] font-bold tracking-[0.12em] text-accent">
            {site.initials}
          </span>
        </NavLink>
        <span className="mono-label text-[8px] text-dim">Build Lab</span>
      </div>

      <nav
        aria-label="Sections"
        className="hide-scrollbar flex flex-1 flex-col items-center gap-0.5 overflow-y-auto py-3"
      >
        {routes.map((route) => {
          const Icon = iconMap[route.icon] || Home;
          return (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === "/"}
              title={route.label}
              className={({ isActive }) =>
                cn(
                  "group relative flex w-full flex-col items-center gap-1 py-2.5 transition-colors",
                  isActive ? "text-accent" : "text-dim hover:text-warm",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-1/2 h-7 w-[2px] -translate-y-1/2 bg-accent transition-transform duration-300",
                      isActive ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-[8px] tracking-[0.14em] transition-colors",
                      isActive ? "text-accent" : "text-dim group-hover:text-muted",
                    )}
                  >
                    {route.index}
                  </span>
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span className="sr-only">{route.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap border border-hair bg-[#0c0e12] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-warm opacity-0 shadow-[0_18px_40px_-24px_rgba(0,0,0,1)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {route.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="flex shrink-0 flex-col items-center gap-1 border-t border-hair py-4">
        <RailButton label="Command palette" onClick={onOpenCommand}>
          <Search size={16} aria-hidden="true" />
        </RailButton>

        <RailButton
          label={osReduced ? "Motion reduced by system" : userEnabled ? "Turn motion off" : "Turn motion on"}
          onClick={onToggleMotion}
          active={motionOn}
        >
          <Sparkles size={16} aria-hidden="true" />
        </RailButton>

        <span
          className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-dim [writing-mode:vertical-rl]"
          aria-hidden="true"
        >
          {osReduced ? "OS / reduced" : motionOn ? "Motion / on" : "Motion / off"}
        </span>
      </div>
    </aside>
  );
}
