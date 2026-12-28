import type { ReactNode } from 'react';

interface BandSectionProps {
  eyebrow: string;
  heading: string;
  /** Optional lead paragraph under the heading. */
  lede?: string;
  /** Band background: default (page), white or ink (dark). */
  tone?: 'white' | 'ink';
  children: ReactNode;
}

/** A full-width band with the standard eyebrow + heading block, then its content. */
export function BandSection({ eyebrow, heading, lede, tone, children }: BandSectionProps) {
  return (
    <section className={tone ? `band ${tone}` : 'band'}>
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{heading}</h2>
          {lede && <p className="lede">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
