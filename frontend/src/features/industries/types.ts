import type { PlatformSlug } from '@/features/platforms/types';
import type { TitledText } from '@/types/content';

export type IndustrySlug = 'financial-services' | 'healthcare' | 'technology';

/** An industry as shown on the Industries overview cards. */
export interface IndustrySummary {
  slug: IndustrySlug;
  name: string;
  /** Used in the card link, e.g. "Explore BFSI". */
  shortName: string;
  heading: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface IndustryQuestion {
  role: string;
  question: string;
}

export interface IndustryArea {
  area: string;
  systems: string;
  proves: string;
  platforms: PlatformSlug[];
}

export interface IndustryRule {
  framework: string;
  expects: string;
  helps: string;
}

/** Everything on an industry page that is not shared by all three. */
export interface IndustryPageData {
  lede: string;
  /** Segments shown as chips under the image. */
  segments: string[];
  questions: IndustryQuestion[];
  pains: TitledText[];
  areas: IndustryArea[];
  promises: string[];
  rules: IndustryRule[];
  /** The two paragraphs of the "For GCCs in India" section. */
  gcc: [string, string];
}
