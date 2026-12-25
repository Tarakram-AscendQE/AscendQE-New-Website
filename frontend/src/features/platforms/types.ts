import type { TitledText } from '@/types/content';

export type PlatformSlug = 'qivvera' | 'tessora' | 'assaya' | 'vigilla' | 'probata';

/** A platform as shown on the overview, in the cross-links and in the industry tables. */
export interface PlatformSummary {
  slug: PlatformSlug;
  name: string;
  /** Where it works, e.g. "Code". */
  area: string;
  /** What it is, e.g. "Independent Change Assurance". */
  category: string;
  /** The leader's question it answers; also the "The problem" heading on its page. */
  question: string;
  summary: string;
  /** Lockup without "by AscendQE", for cards and small sizes. */
  logo: string;
  /** Full lockup with "by AscendQE", for the page hero. */
  lockup: string;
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
