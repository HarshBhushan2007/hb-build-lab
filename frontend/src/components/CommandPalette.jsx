import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";
import { routes } from "../data/nav";

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return routes;
    return routes.filter((r) =>
      [r.label, r.path, r.keywords, r.key].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (active > items.length - 1) setActive(0);
  }, [items.length, active]);

  if (!open) return null;

  function go(route) {
    onClose();
    navigate(route.path);
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % Math.max(items.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1));
    } else if (event.key === "Enter" && items[active]) {
      event.preventDefault();
      go(items[active]);
    } else if (event.key === "Escape") {
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <button className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm" onClick={onClose} aria-label="Close command palette" />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-hair bg-[#14171c] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-3 border-b border-hair px-4">
          <Search size={16} className="text-dim" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            className="h-14 w-full bg-transparent text-sm text-warm outline-none placeholder:text-dim"
            placeholder="Jump to a department..."
            aria-label="Search commands"
          />
          <kbd className="hidden rounded border border-hair px-1.5 py-0.5 font-mono text-[10px] text-dim sm:block">ESC</kbd>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-dim">No matching department.</p>
          ) : (
            items.map((route, index) => (
              <button
                key={route.path}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(route)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors ${index === active ? "bg-accent/10 text-warm" : "text-muted hover:bg-warm/[0.04]"}`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-dim">{route.index}</span>
                  <span className="text-sm font-medium">{route.label}</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[10px] text-dim">
                  {route.path}
                  {index === active ? <CornerDownLeft size={12} className="text-accent" /> : null}
                </span>
              </button>
            ))
          )}
        </div>
        <div className="flex items-center gap-4 border-t border-hair px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
          <span>↑↓ Navigate</span><span>↵ Open</span><span>Ctrl K Toggle</span>
        </div>
      </div>
    </div>
  );
}
