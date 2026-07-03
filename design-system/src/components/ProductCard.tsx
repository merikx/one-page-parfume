import * as React from "react";
import { Bottle } from "./Bottle";
import { Tag } from "./Tag";

export interface ProductCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Product name, e.g. "Nuit Noir". */
  name: React.ReactNode;
  /** Scent notes line, e.g. "Oud · black plum · frankincense". */
  notes?: React.ReactNode;
  /** Volume / concentration line, e.g. "50 ml · parfum". */
  volume?: React.ReactNode;
  /** Formatted price, e.g. "8 900 ₴". */
  price?: React.ReactNode;
  /** Optional badge text shown over the bottle, e.g. "Bestseller". */
  tag?: React.ReactNode;
  /** Bottle gradient stops. */
  bottleFrom?: string;
  bottleTo?: string;
  /** Label for the add button. Defaults to "Add to cart". */
  addLabel?: React.ReactNode;
  /** Called when the add button is clicked. */
  onAdd?: () => void;
}

/**
 * The catalogue tile for a fragrance: a CSS bottle, optional tag, name, notes,
 * volume, price and an add-to-cart button. Composes {@link Bottle} and {@link Tag}.
 */
export const ProductCard = React.forwardRef<HTMLElement, ProductCardProps>(
  (
    {
      name,
      notes,
      volume,
      price,
      tag,
      bottleFrom,
      bottleTo,
      addLabel = "Add to cart",
      onAdd,
      className,
      ...props
    },
    ref
  ) => {
    const cls = ["elx-card", className || ""].filter(Boolean).join(" ");
    return (
      <article ref={ref} className={cls} {...props}>
        <div className="elx-card__visual">
          {tag ? <Tag className="elx-card__tag">{tag}</Tag> : null}
          <Bottle from={bottleFrom} to={bottleTo} />
        </div>
        <div className="elx-card__body">
          <h3 className="elx-card__name">{name}</h3>
          {notes ? <p className="elx-card__notes">{notes}</p> : null}
          {volume ? <span className="elx-card__vol">{volume}</span> : null}
          <div className="elx-card__foot">
            {price ? <span className="elx-card__price">{price}</span> : null}
            <button type="button" className="elx-card__add" onClick={onAdd}>
              {addLabel}
            </button>
          </div>
        </div>
      </article>
    );
  }
);
ProductCard.displayName = "ProductCard";
