import * as React from "react";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * Small uppercase badge used to flag a product ("Bestseller", "New").
 */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, ...props }, ref) => {
    const cls = ["elx-tag", className || ""].filter(Boolean).join(" ");
    return <span ref={ref} className={cls} {...props} />;
  }
);
Tag.displayName = "Tag";
