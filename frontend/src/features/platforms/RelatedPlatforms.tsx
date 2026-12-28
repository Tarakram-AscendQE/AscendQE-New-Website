import { Link } from 'react-router-dom';
import { PlatformLogo } from '@/features/platforms/PlatformLogo';
import { platformPath } from '@/features/platforms/platforms-data';
import type { ProductSlug, ProductSummary } from '@/features/platforms/types';

interface RelatedPlatformsProps {
  platforms: ProductSummary[];
  /** Grid class, e.g. "g4" or "g3 related". */
  className: string;
  /** Per-product text instead of its usual summary. */
  summaries?: Partial<Record<ProductSlug, string>>;
}

/** Linked cards (logo + one line) to other platforms, at the foot of a platform page. */
export function RelatedPlatforms({ platforms, className, summaries }: RelatedPlatformsProps) {
  return (
    <div className={className}>
      {platforms.map((platform) => (
        <Link key={platform.slug} className="card pcard2" to={platformPath(platform.slug)}>
          <PlatformLogo platform={platform} height={30} />
          <p className="mt8">{summaries?.[platform.slug] ?? platform.summary}</p>
        </Link>
      ))}
    </div>
  );
}
