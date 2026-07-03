import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` is the gold gradient CTA; `ghost` is a bordered secondary. */
  variant?: "primary" | "ghost";
  /** Stretch to the full width of the container. */
  block?: boolean;
}

/**
 * Primary call-to-action button in the ÉLIXIR system. Gold gradient with dark
 * ink for `primary`; a quiet bordered button for `ghost`.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", block = false, className, type = "button", ...props }, ref) => {
    const cls = [
      "elx-btn",
      `elx-btn--${variant}`,
      block ? "elx-btn--block" : "",
      className || "",
    ]
      .filter(Boolean)
      .join(" ");
    return <button ref={ref} type={type} className={cls} {...props} />;
  }
);
Button.displayName = "Button";
