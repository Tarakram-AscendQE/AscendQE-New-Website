import type { TitledText } from '@/types/content';

/** The five platforms that share the platform page template. */
export type PlatformSlug = 'qivvera' | 'tessora' | 'assaya' | 'vigilla' | 'probata';
/** Everything on the Platforms page: the five platforms plus Provvex, which runs inside Assaya. */
export type ProductSlug = PlatformSlug | 'provvex';

/** A product as shown on the overview, in the leader questions and in the breadcrumbs. */
export interface ProductSummary {
  slug: ProductSlug;
  name: string;
  /** Where it works on the line from code to production, e.g. "Code". */
  area?: string;
  /** What it is, e.g. "Independent Change Assurance". */
  category: string;
  /** The leader's question it answers; also the "The problem" heading on its page. */
  question: string;
  summary: string;
  /** Lockup without "by AscendQE", for cards and small sizes. */
  logo: string;
  /** Full lockup with "by AscendQE", for the page hero. */
  lockup: string;
  /** Lists draw this logo at this share of the others' height (a solid icon reads larger than the bracket ones). */
  logoScale?: number;
}

/** One of the five platforms: also in the cross-links and the industry tables. */
export interface PlatformSummary extends ProductSummary {
  slug: PlatformSlug;
  area: string;
}

export interface PlatformStep extends TitledText {
  when: string;
}

export interface PlatformCommitment {
  commitment: string;
  target: string;
}

/** Everything on a platform page that is not shared by all five. */
export interface PlatformPageData {
  heading: string;
  lede: string;
  /** Short commitments shown under the hero buttons. */
  promises: string[];
  screen: string;
  screenAlt: string;
  pains: TitledText[];
  capabilities: TitledText[];
  steps: PlatformStep[];
  /** "What each leader gets", in order: CIO, CTO, Head of AI, Head of Quality Engineering. */
  leaderAnswers: [string, string, string, string];
  /** Pricing line under "Our commitments". */
  pricing: string;
  commitments: PlatformCommitment[];
  commitmentsNote?: string;
  /** "Fits your stack" tools. */
  stack: string[];
}
