import { cn } from "../../utils/cn";

export function SectionHeader({ index, eyebrow, title, description, className }) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-3">
        {index ? (
          <span
            className="grid h-7 min-w-7 place-items-center border border-accent/30 bg-accent/[0.05] px-2 font-mono text-[10px] tracking-[0.08em] text-accent"
            aria-hidden="true"
          >
            {index}
          </span>
        ) : null}
        <p className="mono-label flex items-center gap-2 text-accent">
          <span className="h-1 w-1 rotate-45 bg-signal shadow-[0_0_8px_rgba(239,68,68,0.7)]" aria-hidden="true" />
          {eyebrow}
        </p>
        <span className="h-px flex-1 bg-gradient-to-r from-hair to-transparent" aria-hidden="true" />
      </div>

      <h1 className="mt-5 font-display text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-warm">
        {title}
      </h1>

      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">{description}</p>
      ) : null}
    </header>
  );
}
