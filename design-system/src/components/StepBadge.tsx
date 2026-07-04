import * as React from "react";

export interface StepBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The number (or short glyph) inside the circle, e.g. "01". */
  children: React.ReactNode;
}

/**
 * Circled serif number for process steps. Fills with gold and tilts slightly
 * when it — or its parent card — is hovered.
 */
export const StepBadge = React.forwardRef<HTMLSpanElement, StepBadgeProps>(
  ({ className, ...props }, ref) => {
    const cls = ["elx-badge-num", className || ""].filter(Boolean).join(" ");
    return <span ref={ref} className={cls} {...props} />;
  }
);
StepBadge.displayName = "StepBadge";
