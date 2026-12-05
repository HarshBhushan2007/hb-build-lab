import { cn } from "../../utils/cn";

export function Panel({ as: Comp = "div", className, children, hover = false, brackets = false, ...props }) {
  return (
    <Comp
      className={cn("panel", hover && "panel-hover", brackets && "corner-marks", className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
