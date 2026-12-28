import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PlatformLogo } from '@/features/platforms/PlatformLogo';
import type { ProductSummary } from '@/features/platforms/types';

interface PlatformHeroProps {
  platform: ProductSummary;
  heading: string;
  lede: ReactNode;
  /** Label of the main button, which goes to the Proof Sprint form (/start). */
  buttonLabel: string;
  /** The text link next to the button. */
  link: ReactNode;
  /** Short commitments shown under the buttons. */
  promises: string[];
  logoHeight?: number;
  /** Extra class on the hero section. */
  className?: string;
}

/** Hero of a platform page: lockup, "Name · category" eyebrow, heading, lede, two actions and the proof row. */
export function PlatformHero({
  platform,
  heading,
  lede,
  buttonLabel,
  link,
  promises,
  logoHeight = 64,
  className,
}: PlatformHeroProps) {
  return (
    <section className={className ? `hero ${className}` : 'hero'}>
      <div className="wrap">
        <div style={{ maxWidth: '880px' }}>
          <div>
            <div className="pf-lock">
              <PlatformLogo platform={platform} height={logoHeight} variant="lockup" />
            </div>
            <p className="eyebrow">
              {platform.name} · {platform.category}
            </p>
            <h1>{heading}</h1>
            <p className="lede">{lede}</p>
            <div className="actions">
              <Link className="btn" to="/start">
                {buttonLabel}
              </Link>
              {link}
            </div>
            <div className="proofrow">
              {promises.map((promise) => (
                <span key={promise}>{promise}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
