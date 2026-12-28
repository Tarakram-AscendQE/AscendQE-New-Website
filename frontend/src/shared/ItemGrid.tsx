export interface GridItem {
  /** Small mono label above the title, e.g. "THE PAIN" or "01". */
  lab?: string;
  title?: string;
  text?: string;
}

interface ItemGridProps {
  items: GridItem[];
  /** "card" is a white boxed card; "rule" is text under a top rule. */
  kind?: 'card' | 'rule';
  /** Grid class: g2, g3 or g4, plus any modifiers. */
  className?: string;
  /** Class for each item's text paragraph. */
  textClassName?: string;
}

/** A grid of label / title / text items, as used across the platform and industry pages. */
export function ItemGrid({ items, kind = 'card', className = 'g3', textClassName }: ItemGridProps) {
  return (
    <div className={className}>
      {items.map((item) => (
        <div key={item.title ?? item.lab ?? item.text} className={kind}>
          {item.lab && <p className="lab">{item.lab}</p>}
          {item.title && <h3>{item.title}</h3>}
          {item.text && <p className={textClassName}>{item.text}</p>}
        </div>
      ))}
    </div>
  );
}
