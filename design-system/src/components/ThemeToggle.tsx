import * as React from "react";

export type Theme = "light" | "dark";

export interface ThemeToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Current theme. */
  theme: Theme;
  /** Called with the next theme when clicked. */
  onChange?: (next: Theme) => void;
}

const Moon = () => (
  <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);
const Sun = () => (
  <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
  </svg>
);

/**
 * Icon button that flips between light and dark. Controlled: pass the current
 * `theme` and update it in `onChange`. Shows the icon of the active theme.
 */
export const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ theme, onChange, className, ...props }, ref) => {
    const cls = ["elx-icon-btn", className || ""].filter(Boolean).join(" ");
    return (
      <button
        ref={ref}
        type="button"
        className={cls}
        aria-label="Toggle theme"
        onClick={() => onChange?.(theme === "light" ? "dark" : "light")}
        {...props}
      >
        {theme === "light" ? <Sun /> : <Moon />}
      </button>
    );
  }
);
ThemeToggle.displayName = "ThemeToggle";
