import * as React from "react";

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The headline figure, e.g. "48 h" or "100%". */
  value: React.ReactNode;
  /** Caption under the figure, e.g. "delivery across Ukraine". */
  label: React.ReactNode;
}

/**
 * Hero statistic — a large serif figure over an uppercase caption.
 */
export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ value, label, className, ...props }, ref) => {
    const cls = ["elx-stat", className || ""].filter(Boolean).join(" ");
    return (
      <div ref={ref} className={cls} {...props}>
        <strong className="elx-stat__value">{value}</strong>
        <span className="elx-stat__label">{label}</span>
      </div>
    );
  }
);
Stat.displayName = "Stat";
