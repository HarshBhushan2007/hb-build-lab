import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "btn-primary !text-obsidian",
  ghost: "btn-ghost",
  danger:
    "rounded-[2px] border border-signal/40 bg-signal/10 text-signal hover:bg-signal/20",
  subtle:
    "rounded-[2px] border border-transparent bg-warm/[0.04] text-warm hover:border-hair hover:bg-warm/[0.08]",
};

const sizes = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

export const Button = forwardRef(function Button(
  { as: As, to, href, variant = "primary", size = "md", className, children, type, ...props },
  ref,
) {
  const Comp = As || (to ? Link : href ? "a" : "button");
  const cls = cn(base, variants[variant] || variants.primary, sizes[size] || sizes.md, className);

  if (Comp === Link) {
    return (
      <Link ref={ref} to={to} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  if (Comp === "a") {
    return (
      <a ref={ref} href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} type={type || "button"} className={cls} {...props}>
      {children}
    </button>
  );
});
