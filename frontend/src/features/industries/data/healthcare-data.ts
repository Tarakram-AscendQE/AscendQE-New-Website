// Copy for the Healthcare and life sciences page, from the AscendQE Platforms and Industries pack (COPY.md).
import type { IndustryPageData } from '@/features/industries/types';

export const HEALTHCARE_PAGE: IndustryPageData = {
  lede: 'Payers, providers, pharma and medtech already validate software before it touches patients or regulated data. We bring the same discipline to AI and to fast release cycles: written specifications, risk-based testing, stated confidence, and hand-offs to clinicians that always work.',
  segments: [
    'Payers and health plans',
    'Providers and health systems',
    'Pharma and biotech',
    'Medical devices and diagnostics',
    'CROs and life sciences GCCs',
  ],
  questions: [
    {
      role: 'CHIEF MEDICAL INFORMATION OFFICER',
      question: '"Will the assistant ever give clinical advice it shouldn\'t, and how would we know?"',
    },
    {
      role: 'HEAD OF QUALITY AND VALIDATION',
      question: '"How do we validate a system that doesn\'t give the same answer twice?"',
    },
    {
      role: 'CIO, PAYER',
      question: '"Will our prior authorization APIs be ready, and proven, for the 2027 deadline?"',
    },
  ],
  pains: [
    {
      title: 'Validation that stalls releases',
      text: 'Script-heavy validation packages take months. Vendor SaaS upgrades arrive quarterly and each one reopens the question.',
    },
    {
      title: 'Interoperability deadlines',
      text: "Under CMS's interoperability and prior authorization rule, impacted payers must meet most API requirements from 1 January 2027. FHIR APIs, X12 transactions and partner endpoints all need proof.",
    },
    {
      title: 'Summaries that leave things out',
      text: 'Documentation and summarisation AI can drop an allergy or a medication. Omissions are the hardest failure to see and the most costly to miss.',
    },
    {
      title: 'Protected data everywhere',
      text: 'PHI leaks into logs, prompts and test data. HIPAA and the DPDP Act make every copy a liability.',
    },
    {
      title: 'Non-deterministic systems, deterministic auditors',
      text: 'Inspectors expect documented evidence that a system does what it is intended to do. AI gives a different answer each time.',
    },
    {
      title: 'Hand-offs that must never fail',
      text: 'A triage or messaging assistant that does not hand a clinical question to a clinician is a patient-safety issue, not a bug.',
    },
  ],
  areas: [
    {
      area: 'Payer operations',
      systems: 'Prior authorization, claims (X12 837 and 835), eligibility, member portals',
      proves: 'FHIR API contracts, adjudication rules, turnaround and denial reasons',
      platforms: ['tessora', 'qivvera'],
    },
    {
      area: 'Patient-facing AI',
      systems: 'Messaging, triage and scheduling assistants',
      proves: 'Hand-offs on clinical questions, privacy of patient data, safety limits',
      platforms: ['assaya', 'vigilla'],
    },
    {
      area: 'Clinical workflow AI',
      systems: 'Documentation, ambient notes and summarisation',
      proves: 'Omissions and invented facts against thresholds with stated confidence',
      platforms: ['assaya', 'vigilla'],
    },
    {
      area: 'Regulated platforms',
      systems: 'QMS, LIMS, eTMF, EDC and validated SaaS',
      proves: 'Risk-based assurance that fits your validation records',
      platforms: ['tessora', 'probata'],
    },
    {
      area: 'Pharmacovigilance',
      systems: 'Adverse event intake and case processing AI',
      proves: 'Recall on serious events, coding accuracy, audit trail',
      platforms: ['assaya', 'probata'],
    },
    {
      area: 'Interoperability',
      systems: 'HL7 v2 and FHIR R4 interfaces, partner endpoints',
      proves: 'Contract and conformance tests on every change',
      platforms: ['qivvera', 'tessora'],
    },
  ],
  promises: [
    "Risk-based assurance in the spirit of FDA's Computer Software Assurance guidance: test effort follows risk, and validation evidence is produced as you work, not written afterwards.",
    'Vendor release impact assessed and re-tested within days of each upgrade, with an updated validation record.',
    'Summarisation and documentation AI judged on omission and invented-fact rates, with thresholds and stated confidence your clinicians agree.',
    'Every clinical question routed to a clinician, proven on every release and watched every day in production.',
    'No PHI in test environments: synthetic and de-identified data only.',
  ],
  rules: [
    {
      framework: 'FDA Computer Software Assurance guidance (final September 2025, updated February 2026)',
      expects: 'A risk-based approach to assuring production and quality-system software.',
      helps: 'Risk-tiered testing, objective evidence with IDs, independent signer.',
    },
    {
      framework: '21 CFR Part 11 and GxP expectations',
      expects: 'Trustworthy electronic records, audit trails and validated systems.',
      helps: 'Reproducible evidence records with tamper-evident chains.',
    },
    {
      framework: 'CMS interoperability and prior authorization rule (CMS-0057-F)',
      expects:
        'FHIR APIs for patient access, provider access, payer-to-payer and prior authorization, mostly from 1 January 2027.',
      helps: 'Contract and conformance tests for each API, with release evidence.',
    },
    {
      framework: "HIPAA and India's DPDP Act",
      expects: 'Protection of health and personal data.',
      helps: 'PHI checks in logs and prompts; synthetic test data.',
    },
    {
      framework: 'EU AI Act (high-risk rules for AI in regulated products from August 2028)',
      expects: 'Risk management, data quality, human oversight and accuracy for high-risk AI.',
      helps: 'Behaviour specifications, oversight evidence and monitoring records.',
    },
  ],
  gcc: [
    "Own validation and AI assurance for headquarters' regulated platforms, with records inspectors recognise.",
    'Train a cohort on your own systems, win a first signed decision in 15 days, then run the platforms as yours, with our review and independent sign-off, priced per result.',
  ],
};
