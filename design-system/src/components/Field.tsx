import * as React from "react";

export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field label text. */
  label: React.ReactNode;
  /** Render a multi-line textarea instead of an input. */
  multiline?: boolean;
  /** Rows for the textarea when `multiline`. */
  rows?: number;
}

let uid = 0;

/**
 * Labelled form field (input or textarea) styled for the ÉLIXIR contact form.
 */
export const Field = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, FieldProps>(
  ({ label, multiline = false, id, className, rows = 3, ...props }, ref) => {
    const autoId = React.useMemo(() => id || `elx-field-${++uid}`, [id]);
    const wrapCls = ["elx-field", className || ""].filter(Boolean).join(" ");
    return (
      <div className={wrapCls}>
        <label className="elx-field__label" htmlFor={autoId}>
          {label}
        </label>
        {multiline ? (
          <textarea
            id={autoId}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className="elx-field__control"
            rows={rows}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={autoId}
            ref={ref as React.Ref<HTMLInputElement>}
            className="elx-field__control"
            {...props}
          />
        )}
      </div>
    );
  }
);
Field.displayName = "Field";
