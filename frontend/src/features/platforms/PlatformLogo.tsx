import type { ProductSummary } from '@/features/platforms/types';

interface PlatformLogoProps {
  platform: ProductSummary;
  /** Rendered height in px for the bracket logos; the width follows the logo. */
  height: number;
  /** "lockup" adds the "by AscendQE" line; use it only at 48px and taller. */
  variant?: 'logo' | 'lockup';
}

export function PlatformLogo({ platform, height, variant = 'logo' }: PlatformLogoProps) {
  // logoScale evens out list logos; a hero lockup is drawn at the height it is given.
  const px = variant === 'logo' ? Math.round(height * (platform.logoScale ?? 1)) : height;
  return (
    <picture className="plogo">
      <img
        src={variant === 'lockup' ? platform.lockup : platform.logo}
        alt={platform.name}
        height={px}
        style={{ height: `${px}px`, width: 'auto' }}
      />
    </picture>
  );
}
