import * as React from "react";

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {}

/**
 * Small uppercase, letter-spaced label that sits above a section title
 * (e.g. "Collection", "About").
 */
export const Eyebrow = React.forwardRef<HTMLParagraphElement, EyebrowProps>(
  ({ className, ...props }, ref) => {
    const cls = ["elx-eyebrow", className || ""].filter(Boolean).join(" ");
    return <p ref={ref} className={cls} {...props} />;
  }
);
Eyebrow.displayName = "Eyebrow";

export interface TitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level to render. Defaults to `h2`. */
  as?: "h1" | "h2" | "h3";
}

/**
 * Serif display heading. Wrap words in `<em>` for the gold italic accent.
 */
export const Title = React.forwardRef<HTMLHeadingElement, TitleProps>(
  ({ as = "h2", className, ...props }, ref) => {
    const cls = ["elx-title", className || ""].filter(Boolean).join(" ");
    return React.createElement(as, { ref, className: cls, ...props });
  }
);
Title.displayName = "Title";
