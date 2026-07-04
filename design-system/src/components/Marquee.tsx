import * as React from "react";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Strings to scroll, separated by a gold ✦. Rendered twice for a seamless loop. */
  items: React.ReactNode[];
  /** Seconds for one full loop. Default 36. */
  duration?: number;
  /** Separator glyph between items. Default "✦". */
  separator?: React.ReactNode;
}

/**
 * Infinite horizontally scrolling strip of serif italic items — the decorative
 * "scent ticker". Pauses on hover; the track is duplicated internally so the
 * translateX(-50%) loop is seamless. Marked aria-hidden: purely decorative,
 * so keep the content available elsewhere for assistive tech.
 */
export const Marquee = React.forwardRef<HTMLDivElement, MarqueeProps>(
  ({ items, duration = 36, separator = "✦", className, style, ...props }, ref) => {
    const cls = ["elx-marquee", className || ""].filter(Boolean).join(" ");
    const half = items.map((item, i) => (
      <React.Fragment key={i}>
        <span className="elx-marquee__item">{item}</span>
        <span className="elx-marquee__sep">{separator}</span>
      </React.Fragment>
    ));
    return (
      <div
        ref={ref}
        className={cls}
        aria-hidden="true"
        style={{ ...style, ["--elx-marquee-duration" as string]: `${duration}s` }}
        {...props}
      >
        <div className="elx-marquee__track">
          {half}
          {half}
        </div>
      </div>
    );
  }
);
Marquee.displayName = "Marquee";
