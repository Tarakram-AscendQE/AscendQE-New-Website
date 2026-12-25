// The three industries: names, images and card text shared by the overview and the industry pages.
import bfsiImage from '@/assets/industries/industry-bfsi.webp';
import healthcareImage from '@/assets/industries/industry-healthcare.webp';
import saasImage from '@/assets/industries/industry-saas.webp';
import type { IndustrySlug, IndustrySummary } from '@/features/industries/types';

export const INDUSTRIES: IndustrySummary[] = [
  {
    slug: 'financial-services',
    name: 'Financial services and insurance',
    shortName: 'BFSI',
    heading: 'Prove the model before the examiner asks.',
    summary: 'Banks, NBFCs, payment firms and insurers now run AI inside credit, claims, fraud and service.',
    image: bfsiImage,
    imageAlt:
      "Loan origination journey coverage and a credit model's approval rates by segment with a signed Ship. Illustrative.",
  },
  {
    slug: 'healthcare',
    name: 'Healthcare and life sciences',
    shortName: 'Healthcare',
    heading: 'Validation culture, applied to AI.',
    summary:
      'Payers, providers, pharma and medtech already validate software before it touches patients or regulated data.',
    image: healthcareImage,
    imageAlt:
      'Prior authorization FHIR API contract tests and a visit summariser release with a Fix verdict. Illustrative.',
  },
  {
    slug: 'technology',
    name: 'Technology and SaaS',
    shortName: 'Technology',
    heading: 'Ship daily. Prove it weekly.',
    summary: 'You were first to adopt AI coding tools and to put copilots and agents in your product.',
    image: saasImage,
    imageAlt:
      "Cross-tenant probe matrix for an in-product copilot showing one leak, and a day's release train with one release held. Illustrative.",
  },
];

export const industryPath = (slug: IndustrySlug) => `/industries/${slug}`;

export function getIndustry(slug: IndustrySlug): IndustrySummary {
  const industry = INDUSTRIES.find((item) => item.slug === slug);
  if (!industry) throw new Error(`Unknown industry: ${slug}`);
  return industry;
}
