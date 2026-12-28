// The five AscendQE platforms and Provvex: names, logos and one-line summaries shared by every page that lists them.
import assayaLogo from '@/assets/platforms/assaya-lockup-plain.svg';
import assayaLockup from '@/assets/platforms/assaya-lockup.svg';
import probataLogo from '@/assets/platforms/probata-lockup-plain.svg';
import probataLockup from '@/assets/platforms/probata-lockup.svg';
import provvexLogo from '@/assets/platforms/provvex-logo.webp';
import qivveraLogo from '@/assets/platforms/qivvera-lockup-plain.svg';
import qivveraLockup from '@/assets/platforms/qivvera-lockup.svg';
import tessoraLogo from '@/assets/platforms/tessora-lockup-plain.svg';
import tessoraLockup from '@/assets/platforms/tessora-lockup.svg';
import vigillaLogo from '@/assets/platforms/vigilla-lockup-plain.svg';
import vigillaLockup from '@/assets/platforms/vigilla-lockup.svg';
import type { PlatformSlug, PlatformSummary, ProductSlug, ProductSummary } from '@/features/platforms/types';

export const PLATFORMS: PlatformSummary[] = [
  {
    slug: 'qivvera',
    name: 'Qivvera',
    area: 'Code',
    category: 'Independent Change Assurance',
    question: 'Can we trust every change, including the ones AI wrote?',
    summary: 'Every change, human or AI-written, assured before it merges.',
    logo: qivveraLogo,
    lockup: qivveraLockup,
  },
  {
    slug: 'tessora',
    name: 'Tessora',
    area: 'Journeys',
    category: 'Agentic test engineering',
    question: 'Can testing keep up with AI-speed delivery?',
    summary: 'Critical journeys covered by agents, regression under 30 minutes.',
    logo: tessoraLogo,
    lockup: tessoraLockup,
  },
  {
    slug: 'assaya',
    name: 'Assaya',
    area: 'AI behaviour',
    category: 'AI and agent assurance',
    question: 'Is this AI agent safe and good enough to launch?',
    summary: 'A signed Ship, Fix or Stop before any AI goes live.',
    logo: assayaLogo,
    lockup: assayaLockup,
  },
  {
    slug: 'vigilla',
    name: 'Vigilla',
    area: 'Production',
    category: 'Production AI quality',
    question: 'Is it still behaving after launch?',
    summary: 'Live AI systems scored every day, alerts confirmed by people.',
    logo: vigillaLogo,
    lockup: vigillaLockup,
  },
  {
    slug: 'probata',
    name: 'Probata',
    area: 'The record',
    category: 'AI risk, compliance and value evidence',
    question: 'What do we show the auditor, and the board?',
    summary: 'Evidence for the auditor and value for the board, per AI system.',
    logo: probataLogo,
    lockup: probataLockup,
  },
];

/** AI adversarial testing and red teaming: part of Assaya, with its own page (not the platform template). */
export const PROVVEX: ProductSummary = {
  slug: 'provvex',
  name: 'Provvex',
  category: 'AI adversarial testing & red teaming',
  question: 'What happens when someone tries to make your AI fail?',
  summary: 'Test whether agents respect permissions and business rules under pressure. Part of Assaya.',
  logo: provvexLogo,
  lockup: provvexLogo,
  logoScale: 0.85,
};

/** The six products, in Platforms-page order: Provvex opens the second row, right after Assaya. */
export const PRODUCTS: ProductSummary[] = [...PLATFORMS.slice(0, 3), PROVVEX, ...PLATFORMS.slice(3)];

export const platformPath = (slug: ProductSlug) => `/platforms/${slug}`;

export function getPlatform(slug: PlatformSlug): PlatformSummary {
  const platform = PLATFORMS.find((item) => item.slug === slug);
  if (!platform) throw new Error(`Unknown platform: ${slug}`);
  return platform;
}

export function getProduct(slug: ProductSlug): ProductSummary {
  const product = PRODUCTS.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}
