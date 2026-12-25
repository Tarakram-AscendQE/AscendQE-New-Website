// Copy for the Probata page, from the AscendQE Platforms and Industries pack (COPY.md).
import screen from '@/assets/platforms/probata-screen.webp';
import type { PlatformPageData } from '@/features/platforms/types';

export const PROBATA_PAGE: PlatformPageData = {
  heading: 'Show me the evidence. One record per AI system, current every quarter.',
  lede: 'Probata keeps one record for every AI system: the claims made about it, the proof behind each claim, the rules it must meet, and whether it is worth what it costs. Every result from Qivvera, Tessora, Assaya and Vigilla lands here with an evidence ID, so any claim can be traced to its proof in one click.',
  promises: ['Any claim traced to proof', 'Refreshed every quarter', 'Mapped to the rules that apply'],
  screen,
  screenAlt:
    'Probata system record for a claims assistant: five claims each linked to an evidence ID, controls with linked evidence per framework, measured value and full monthly cost. Illustrative data.',
  pains: [
    {
      title: 'Policy without proof',
      text: "You have an AI policy and an inventory. When the examiner asks how the claims model was tested, the answer is in someone's inbox.",
    },
    {
      title: 'Rules keep arriving',
      text: "The EU AI Act, the NAIC model bulletin, RBI's FREE-AI framework, NIST AI RMF and ISO/IEC 42001 each ask for evidence in a different shape.",
    },
    {
      title: 'Value nobody can show',
      text: "MIT's NANDA research found that about 95% of organisations were getting no measurable return from generative AI. Boards now ask which systems earn their keep.",
    },
  ],
  capabilities: [
    {
      title: 'AI inventory and risk tiers',
      text: 'Every AI system, its owner, its purpose and its risk tier, kept current as systems are added, changed or retired.',
    },
    {
      title: 'Obligation map',
      text: 'For each system, which rules apply, which controls answer them, and which evidence proves each control, per framework.',
    },
    {
      title: 'Claim-to-proof chain',
      text: 'Each claim links to graded, reproducible evidence with an ID and a date. Records are hash-chained, so tampering shows.',
    },
    {
      title: 'Evidence packs, assembled',
      text: 'System card, risk assessment, test and monitoring evidence, oversight design and known limits, built from the other four platforms rather than by hand.',
    },
    {
      title: 'Value record',
      text: 'Claimed value, measured value and full cost (compute, oversight and rework) each quarter, ending in a decision: continue, change or retire.',
    },
    {
      title: 'Shared views',
      text: 'Read-only packs for auditors, regulators and enterprise customers, and ready answers for AI sections of security questionnaires.',
    },
  ],
  steps: [
    {
      when: 'Week 1',
      title: 'Map obligations',
      text: 'Which rules apply to each system: model risk, NAIC, NIST AI RMF, ISO/IEC 42001, EU AI Act, RBI FREE-AI.',
    },
    {
      when: 'Weeks 1–3',
      title: 'Collect',
      text: 'Testing, evals, red teaming and monitoring gathered into one record, each item with an ID and a date.',
    },
    { when: 'Weeks 2–4', title: 'Fill the gaps', text: 'Run the missing test, or record the gap honestly.' },
    {
      when: 'Every quarter',
      title: 'Refresh and decide',
      text: 'Packs refreshed, stale evidence flagged, and a continue, change or retire decision on value.',
    },
  ],
  leaderAnswers: [
    'One place to answer the board, the auditor and the regulator about every AI system, and which ones earn their cost.',
    'Audit and customer evidence produced as a by-product of engineering, not a quarter-end fire drill.',
    'A credible record for each system that makes approvals faster, not slower.',
    "Your team's test and monitoring work, turned into evidence leadership can use.",
  ],
  pricing: 'Priced per AI system pack. Never per hour. Every engagement starts with a fixed-price Proof Sprint.',
  commitments: [
    { commitment: 'Evidence pack refreshed', target: 'Every quarter' },
    { commitment: 'Any claim traced to its proof', target: 'In minutes, by evidence ID' },
    { commitment: 'Missing evidence', target: 'Recorded honestly, never papered over' },
    { commitment: 'Evidence older than a quarter', target: 'Flagged automatically' },
  ],
  commitmentsNote:
    'Probata maps evidence to obligations. It is not a legal opinion: your counsel and advisers decide whether an obligation is met.',
  stack: ['Your GRC tool', 'ServiceNow', 'Confluence and SharePoint', 'JSON and PDF packs', 'Read-only auditor views'],
};
