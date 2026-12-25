// Copy for the Financial services and insurance page, from the AscendQE Platforms and Industries pack (COPY.md).
import type { IndustryPageData } from '@/features/industries/types';

export const FINANCIAL_SERVICES_PAGE: IndustryPageData = {
  lede: 'Banks, NBFCs, payment firms and insurers now run AI inside credit, claims, fraud and service. We cover the journeys your customers and regulators care about, and give every model and agent an independent, signed decision with evidence your model-risk and audit teams can follow.',
  segments: [
    'Retail and commercial banking',
    'Lending and NBFCs',
    'Payments and cards',
    'General, life and health insurance',
    'Wealth and capital markets',
  ],
  questions: [
    {
      role: 'CHIEF RISK OFFICER',
      question: '"Can I defend this credit model to the examiner, including how it treats different customer groups?"',
    },
    {
      role: 'HEAD OF CLAIMS',
      question: '"Will the claims agent ever approve above an adjuster\'s limit, and can we prove it won\'t?"',
    },
    {
      role: 'CIO',
      question: '"Can we take core and payments changes to production weekly without a war room every time?"',
    },
  ],
  pains: [
    {
      title: 'Regulatory releases with fixed dates',
      text: "Rate changes, reporting formats and rule updates land on dates you don't choose. Regression has to be complete and fast, every time.",
    },
    {
      title: 'Interface sprawl',
      text: 'Core banking, card switches, UPI and IMPS rails, bureaus, KYC providers and dozens of partner APIs. One change ripples through all of them.',
    },
    {
      title: 'Batch and period-end risk',
      text: 'End-of-day, month-end and year-end runs, interest accrual and reconciliation break in ways UI tests never see.',
    },
    {
      title: "Production data you can't use",
      text: 'Masked copies are stale and partial, and the DPDP Act raises the cost of getting it wrong. Testing needs realistic data without the personal data.',
    },
    {
      title: 'Models without independent validation evidence',
      text: 'Credit, fraud, pricing and claims models change faster than model-risk teams can re-validate them, and GenAI assistants add invented answers and injection risk.',
    },
    {
      title: 'Audit trails that take weeks to rebuild',
      text: 'ITGC and change-management audits ask who approved each change and on what evidence. Rebuilding that from tickets is slow and painful.',
    },
  ],
  areas: [
    {
      area: 'Lending',
      systems: 'Origination, decision engines, sanction, disbursal, collections',
      proves: 'Journeys covered, decision logic and fairness across segments',
      platforms: ['tessora', 'assaya'],
    },
    {
      area: 'Payments and cards',
      systems: 'UPI, IMPS, NEFT and RTGS flows, ISO 20022 messages, card switches',
      proves: 'End-to-end flows, message formats, reconciliation',
      platforms: ['tessora', 'qivvera'],
    },
    {
      area: 'Insurance',
      systems: 'Quote-to-bind, policy administration, claims from first notice to settlement',
      proves: 'Rating accuracy, payout limits, hand-offs to adjusters',
      platforms: ['tessora', 'assaya'],
    },
    {
      area: 'Fraud and risk',
      systems: 'Transaction monitoring, AML, fraud scoring models',
      proves: 'False-positive rates by segment, drift after data changes',
      platforms: ['assaya', 'vigilla'],
    },
    {
      area: 'Customer-facing AI',
      systems: 'Service assistants, advice copilots, collections agents',
      proves: 'Suitability, invented terms, injection attacks, what it must never say',
      platforms: ['assaya', 'vigilla'],
    },
    {
      area: 'Governance',
      systems: 'Model inventory, model risk management, ITGC change evidence',
      proves: 'One evidence pack per model, change certificates per release',
      platforms: ['probata', 'qivvera'],
    },
  ],
  promises: [
    'Critical journeys, from loan origination to claim settlement, covered against agreed scenarios, with full regression in under 30 minutes.',
    'Every credit, fraud, pricing and claims model, and every GenAI assistant, gets a signed Ship, Fix or Stop before release, including fairness across customer groups.',
    'Every change to core, payments and lending code carries a change certificate your ITGC auditors can read.',
    'Testing on synthetic customer data: no production personal data in test environments.',
    'One evidence pack per model, mapped to the frameworks you answer to and refreshed every quarter.',
  ],
  rules: [
    {
      framework: 'RBI Master Direction on IT governance, risk, controls and assurance (in force since 1 April 2024)',
      expects: 'IT governance, change management, risk management and assurance practices for regulated entities.',
      helps: 'Change certificates from Qivvera; test and release evidence with IDs and dates.',
    },
    {
      framework: 'RBI FREE-AI Committee report (August 2025)',
      expects: 'A framework of principles and recommendations for responsible AI in the financial sector.',
      helps: 'Independent AI verdicts and evidence packs per model; mapped, not a compliance claim.',
    },
    {
      framework: "NAIC model bulletin on insurers' use of AI (adopted by about 24 US states)",
      expects: 'A written AI program, with governance, documentation, testing and third-party oversight.',
      helps: 'Testing and monitoring evidence per AI system, linked to the controls in your program.',
    },
    {
      framework: 'EU DORA (for GCCs and firms serving EU entities)',
      expects: 'ICT risk management, incident reporting and resilience testing.',
      helps: 'Resilience and regression evidence; incident-linked re-tests.',
    },
    {
      framework: 'Model risk management (for example SR 11-7 in the US)',
      expects: 'Independent validation, ongoing monitoring and documentation of models.',
      helps: 'Independent signer, reproducible evidence, daily production scoring.',
    },
  ],
  gcc: [
    "Become the centre that signs off AI and core releases for headquarters, with evidence HQ's model-risk and audit teams accept.",
    'Train a cohort on your own systems, win a first signed decision in 15 days, then run the platforms as yours, with our review and independent sign-off, priced per result.',
  ],
};
