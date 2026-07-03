import * as React from "react";

export interface BottleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Top gradient stop — the "glass" highlight colour. */
  from?: string;
  /** Bottom gradient stop — the darker base of the flacon. */
  to?: string;
}

/**
 * Decorative, CSS-only perfume flacon. Colours are driven by `from`/`to` so a
 * card can give each scent its own bottle. Purely presentational.
 */
export const Bottle = React.forwardRef<HTMLDivElement, BottleProps>(
  ({ from = "#3a2b3f", to = "#1c1420", className, style, ...props }, ref) => {
    const cls = ["elx-bottle", className || ""].filter(Boolean).join(" ");
    return (
      <div
        ref={ref}
        className={cls}
        aria-hidden="true"
        style={{ background: `linear-gradient(160deg, ${from}, ${to})`, ...style }}
        {...props}
      />
    );
  }
);
Bottle.displayName = "Bottle";
