import * as React from "react";

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Delay before the entrance starts, in milliseconds — use for stagger. */
  delay?: number;
  /** How much of the element must be visible before revealing (0–1). Default 0.15. */
  threshold?: number;
  children: React.ReactNode;
}

/**
 * Fade-up-on-scroll wrapper. Renders hidden, then plays the entrance the first
 * time it intersects the viewport. Respects prefers-reduced-motion via the
 * `.elx-reveal` styles (content is simply visible, no motion).
 */
export const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ delay = 0, threshold = 0.15, className, style, children, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const [shown, setShown] = React.useState(false);

    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    React.useEffect(() => {
      const el = innerRef.current;
      if (!el || shown) return;
      if (typeof IntersectionObserver === "undefined") {
        setShown(true);
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            setShown(true);
            io.disconnect();
          }
        },
        { threshold }
      );
      io.observe(el);
      return () => io.disconnect();
    }, [shown, threshold]);

    const cls = ["elx-reveal", shown ? "is-in" : "", className || ""].filter(Boolean).join(" ");
    return (
      <div
        ref={innerRef}
        className={cls}
        style={delay ? { ...style, ["--elx-delay" as string]: `${delay}ms` } : style}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Reveal.displayName = "Reveal";
