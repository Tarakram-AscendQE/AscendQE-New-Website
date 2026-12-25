import type { PlatformSummary } from '@/features/platforms/types';

interface PlatformLogoProps {
  platform: PlatformSummary;
  /** Rendered height in px; the width follows the logo. */
  height: number;
  /** "lockup" adds the "by AscendQE" line; use it only at 48px and taller. */
  variant?: 'logo' | 'lockup';
}

export function PlatformLogo({ platform, height, variant = 'logo' }: PlatformLogoProps) {
  return (
    <picture className="plogo">
      <img
        src={variant === 'lockup' ? platform.lockup : platform.logo}
        alt={platform.name}
        height={height}
        style={{ height: `${height}px`, width: 'auto' }}
      />
    </picture>
  );
}
