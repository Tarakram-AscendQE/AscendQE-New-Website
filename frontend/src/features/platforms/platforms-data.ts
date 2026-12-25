// The five AscendQE platforms: names, logos and one-line summaries shared by every page that lists them.
import assayaLogo from '@/assets/platforms/assaya-lockup-plain.svg';
import assayaLockup from '@/assets/platforms/assaya-lockup.svg';
import probataLogo from '@/assets/platforms/probata-lockup-plain.svg';
import probataLockup from '@/assets/platforms/probata-lockup.svg';
import qivveraLogo from '@/assets/platforms/qivvera-lockup-plain.svg';
import qivveraLockup from '@/assets/platforms/qivvera-lockup.svg';
import tessoraLogo from '@/assets/platforms/tessora-lockup-plain.svg';
import tessoraLockup from '@/assets/platforms/tessora-lockup.svg';
import vigillaLogo from '@/assets/platforms/vigilla-lockup-plain.svg';
import vigillaLockup from '@/assets/platforms/vigilla-lockup.svg';
import type { PlatformSlug, PlatformSummary } from '@/features/platforms/types';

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

export const platformPath = (slug: PlatformSlug) => `/platforms/${slug}`;

export function getPlatform(slug: PlatformSlug): PlatformSummary {
  const platform = PLATFORMS.find((item) => item.slug === slug);
  if (!platform) throw new Error(`Unknown platform: ${slug}`);
  return platform;
}
