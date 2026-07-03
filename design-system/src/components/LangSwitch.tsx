import * as React from "react";

export interface LangOption {
  /** Language code stored/emitted, e.g. "uk". */
  code: string;
  /** Label shown on the control, e.g. "УКР". */
  label: string;
}

export interface LangSwitchProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Available languages, in display order. */
  options: LangOption[];
  /** Currently active language code. */
  value: string;
  /** Called with the chosen code. */
  onChange?: (code: string) => void;
}

/**
 * Compact inline language switcher (e.g. `УКР / EN`). The active code is
 * highlighted. Controlled via `value` / `onChange`.
 */
export const LangSwitch = React.forwardRef<HTMLDivElement, LangSwitchProps>(
  ({ options, value, onChange, className, ...props }, ref) => {
    const cls = ["elx-lang-switch", className || ""].filter(Boolean).join(" ");
    return (
      <div ref={ref} className={cls} role="group" aria-label="Language" {...props}>
        {options.map((opt, i) => (
          <React.Fragment key={opt.code}>
            {i > 0 ? <span className="elx-lang-sep" aria-hidden="true">/</span> : null}
            <button
              type="button"
              className={["elx-lang-btn", opt.code === value ? "is-active" : ""]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={opt.code === value}
              onClick={() => onChange?.(opt.code)}
            >
              {opt.label}
            </button>
          </React.Fragment>
        ))}
      </div>
    );
  }
);
LangSwitch.displayName = "LangSwitch";
