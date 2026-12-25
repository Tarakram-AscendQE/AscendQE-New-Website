// Copy for the Technology and SaaS page, from the AscendQE Platforms and Industries pack (COPY.md).
import type { IndustryPageData } from '@/features/industries/types';

export const TECHNOLOGY_PAGE: IndustryPageData = {
  lede: 'You were first to adopt AI coding tools and to put copilots and agents in your product. We keep the speed and remove the defect bill, and we give you proof for the AI questions in every enterprise security review.',
  segments: [
    'B2B SaaS',
    'Platform and infrastructure software',
    'Fintech and healthtech products',
    'Marketplaces and consumer apps',
    'Product engineering GCCs',
  ],
  questions: [
    { role: 'CTO', question: '"Is AI-written code making our product less secure?"' },
    { role: 'VP OF ENGINEERING', question: '"Can regression keep up with twenty deploys a day?"' },
    { role: 'CHIEF PRODUCT OFFICER', question: '"What do we tell enterprise customers who ask how our AI is tested?"' },
  ],
  pains: [
    {
      title: 'Deploy frequency outran regression',
      text: 'Trunk-based development, feature flags and canaries moved fast. End-to-end suites did not, and flaky tests now block the pipeline.',
    },
    {
      title: 'AI-written code at scale',
      text: 'A growing share of each pull request comes from assistants and agents. Review depth fell as volume rose.',
    },
    {
      title: 'Tenant isolation in AI features',
      text: "Retrieval across a shared index can surface one customer's data to another. One leak can end an enterprise relationship.",
    },
    {
      title: 'Agents that cost too much',
      text: 'Runaway tool loops and verbose prompts turn a margin-positive feature into a loss, quietly.',
    },
    {
      title: 'Deals stalled on questionnaires',
      text: "Enterprise buyers' security reviews now carry an AI section. Without evidence, sales cycles stretch by months.",
    },
    {
      title: 'Integrations and APIs everywhere',
      text: 'Every API version, webhook and marketplace integration is a contract someone depends on.',
    },
  ],
  areas: [
    {
      area: 'Code',
      systems: 'AI-assisted development across every repository',
      proves: 'Gates on every change; what AI adds to the codebase, monthly',
      platforms: ['qivvera'],
    },
    {
      area: 'Core product journeys',
      systems: 'Sign-up, SSO and SCIM, permissions, billing, integrations',
      proves: 'Journeys covered, regression under 30 minutes',
      platforms: ['tessora'],
    },
    {
      area: 'In-product AI',
      systems: 'Copilots, agents and AI search',
      proves: 'Tenant isolation, injection, cost limits, hand-offs; a verdict per release',
      platforms: ['assaya'],
    },
    {
      area: 'AI in production',
      systems: 'Live copilots and agents',
      proves: 'Daily scoring, provider-change radar, cost per task',
      platforms: ['vigilla'],
    },
    {
      area: 'Trust and sales',
      systems: 'Security reviews, SOC 2 and ISO audits, customer contracts',
      proves: 'An evidence pack per AI feature',
      platforms: ['probata'],
    },
    {
      area: 'APIs and platform',
      systems: 'Public APIs, webhooks, SDKs',
      proves: 'Contract tests on every change, version compatibility',
      platforms: ['qivvera', 'tessora'],
    },
  ],
  promises: [
    'Every pull request, human or AI-written, passes or is blocked in under ten minutes, with the reason in the pull request.',
    'Core product journeys covered against agreed scenarios, with full regression in under 30 minutes.',
    'Every AI feature release gets a signed verdict, including cross-tenant probes, injection tests and cost limits.',
    'Live AI features scored every day, with provider model changes caught in hours.',
    'An evidence pack per AI feature that answers the AI section of customer security questionnaires with proof.',
  ],
  rules: [
    {
      framework: 'Customer security questionnaires',
      expects: 'Increasingly ask how AI features are tested, monitored and isolated.',
      helps: 'An evidence pack per AI feature, shareable read-only.',
    },
    {
      framework: 'SOC 2 and ISO/IEC 27001 audits',
      expects: 'Change management, testing and monitoring controls.',
      helps: 'Change certificates and test evidence with IDs and dates.',
    },
    {
      framework: 'ISO/IEC 42001',
      expects: 'A management system for AI: risk, impact, lifecycle controls.',
      helps: 'AI inventory, risk tiers and lifecycle evidence per system.',
    },
    {
      framework: 'EU AI Act, for customers in the EU (high-risk obligations from December 2027)',
      expects: 'Duties that depend on how customers use your AI.',
      helps: 'Verdicts and records your customers can rely on in their own assessments.',
    },
    {
      framework: 'OWASP Top 10 for LLM applications',
      expects: 'The common attack and failure classes for LLM features.',
      helps: 'Red-team coverage mapped class by class.',
    },
  ],
  gcc: [
    "Run AI quality as a platform for headquarters' product teams, with gates, verdicts and evidence they can see.",
    'Train a cohort on your own systems, win a first signed decision in 15 days, then run the platforms as yours, with our review and independent sign-off, priced per result.',
  ],
};
