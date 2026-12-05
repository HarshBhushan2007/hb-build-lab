import { cn } from "../../utils/cn";

export function Badge({ children, tone = "default", dot = false, className }) {
  const tones = {
    default: "border-hair bg-warm/[0.03] text-muted",
    accent: "border-accent/30 bg-accent/10 text-accent",
    signal: "border-signal/30 bg-signal/10 text-signal",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]",
        tones[tone] || tones.default,
        className,
      )}
    >
      {dot ? (
        <span
          className={cn(
            "h-1 w-1 rounded-full",
            tone === "signal" ? "bg-signal" : tone === "accent" ? "bg-accent" : "bg-muted",
          )}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
