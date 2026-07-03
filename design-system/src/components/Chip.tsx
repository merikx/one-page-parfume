import * as React from "react";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Highlights the chip as the selected filter (gold fill). */
  active?: boolean;
}

/**
 * Pill filter control, e.g. the fragrance-family filters ("All", "Woody", …).
 * Set `active` on the currently selected chip.
 */
export const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  ({ active = false, className, type = "button", ...props }, ref) => {
    const cls = ["elx-chip", active ? "is-active" : "", className || ""]
      .filter(Boolean)
      .join(" ");
    return (
      <button
        ref={ref}
        type={type}
        className={cls}
        role="tab"
        aria-selected={active}
        {...props}
      />
    );
  }
);
Chip.displayName = "Chip";
