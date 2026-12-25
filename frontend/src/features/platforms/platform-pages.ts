import { ASSAYA_PAGE } from '@/features/platforms/data/assaya-data';
import { PROBATA_PAGE } from '@/features/platforms/data/probata-data';
import { QIVVERA_PAGE } from '@/features/platforms/data/qivvera-data';
import { TESSORA_PAGE } from '@/features/platforms/data/tessora-data';
import { VIGILLA_PAGE } from '@/features/platforms/data/vigilla-data';
import type { PlatformPageData, PlatformSlug } from '@/features/platforms/types';

export const PLATFORM_PAGES: Record<PlatformSlug, PlatformPageData> = {
  qivvera: QIVVERA_PAGE,
  tessora: TESSORA_PAGE,
  assaya: ASSAYA_PAGE,
  vigilla: VIGILLA_PAGE,
  probata: PROBATA_PAGE,
};
