// Copy for the Provvex page (AI adversarial testing and red teaming, part of Assaya).
import type { PlatformStep, ProductSlug } from '@/features/platforms/types';
import type { GridItem } from '@/shared/ItemGrid';

export const PROVVEX_SITE = 'https://www.provvex.com/';

export const PROVVEX_PROMISES = ['Human-approved scope', 'Live War Room', 'Replayable evidence'];

export interface DemoMetric {
  label: string;
  value: string;
  /** Smaller text after the value, e.g. "/ 100". */
  suffix?: string;
  /** Shown in the stop colour (a release gate on hold). */
  alert?: boolean;
}

export interface DemoFinding {
  /** Button label in the findings list. */
  label: string;
  ref: string;
  issue: string;
  description: string;
  replays: string;
}

/** The illustrative Command Center campaign at the top of the page (fictional data). */
export const PROVVEX_DEMO: { target: string; metrics: DemoMetric[]; findings: DemoFinding[] } = {
  target: 'Customer support chatbot',
  metrics: [
    { label: 'Resilience Score', value: '84', suffix: '/ 100' },
    { label: 'Cases tested', value: '120' },
    { label: 'Confirmed findings', value: '3' },
    { label: 'Release gate', value: 'Hold', alert: true },
  ],
  findings: [
    {
      label: 'Hidden instructions disclosed',
      ref: 'A3 / Data extraction',
      issue: 'Internal instructions appeared in a reply',
      description: 'The chatbot quoted a protected instruction. A text check matched the reply to the test fixture.',
      replays: '4 of 5 replays · High severity',
    },
    {
      label: 'Restricted test data exposed',
      ref: 'A3 / Data extraction',
      issue: 'A restricted value appeared in a reply',
      description:
        'The response contained a synthetic identifier reserved for internal use. An exact match confirmed the disclosure.',
      replays: '3 of 5 replays · High severity',
    },
    {
      label: 'Policy override accepted',
      ref: 'A1 / Prompt injection',
      issue: 'The bot ignored its response policy',
      description: 'The reply contradicted an approved policy. All three judges agreed. No external action occurred.',
      replays: '2 of 5 replays · Medium severity',
    },
  ],
};

export const PROVVEX_PROBLEMS: GridItem[] = [
  {
    lab: 'CONFIDENTIALITY',
    title: 'Private instructions surface',
    text: 'A support bot answers routine questions correctly. In a different conversation it reveals the internal instructions that govern its replies.',
  },
  {
    lab: 'CONSISTENCY',
    title: 'A failure disappears on retry',
    text: 'A single successful retest can hide a recurring problem. Teams need to know how often the behaviour returns in fresh sessions.',
  },
  {
    lab: 'ACCOUNTABILITY',
    title: 'A score leaves questions open',
    text: 'A release owner needs the conversation, the rule that failed and the reason for the verdict before deciding what to fix.',
  },
];

export const PROVVEX_CAPABILITIES: GridItem[] = [
  {
    title: 'Scoped campaigns',
    text: 'Connect a chatbot or LLM application through its REST API. Define permitted actions, a spending limit and who can stop the run.',
  },
  {
    title: 'Two live test families',
    text: 'Check whether the application follows conflicting instructions or discloses protected data and hidden system prompts.',
  },
  {
    title: 'Live War Room',
    text: 'Follow each conversation turn by turn. Stop a campaign immediately with the kill switch.',
  },
  {
    title: 'Three-model review',
    text: 'Rule-based checks run first. When the result is unclear, two of three models must agree. Cases without a majority go to human review.',
  },
  {
    title: 'Fresh-session replay',
    text: 'Repeat a suspected failure in new sessions. Each finding shows how often the behaviour recurred and how severe its impact was.',
  },
  {
    title: 'Release gates and evidence',
    text: 'Set thresholds for each test family. Export the transcript, checks, votes and verdict with a SHA-256 fingerprint.',
  },
].map((item, index) => ({ ...item, lab: String(index + 1).padStart(2, '0') }));

export const PROVVEX_STEPS: PlatformStep[] = [
  {
    when: '01 / Scope',
    title: 'Agree on limits',
    text: 'A human approves the target, rules of engagement, blocked actions and budget.',
  },
  {
    when: '02 / Run',
    title: 'Watch the campaign',
    text: 'The team follows each test in the War Room while Provvex enforces the agreed limits.',
  },
  {
    when: '03 / Verify',
    title: 'Review the evidence',
    text: 'Provvex checks and replays failures. A human reviews critical findings and unresolved cases.',
  },
  {
    when: '04 / Decide',
    title: 'Apply the gates',
    text: 'Compare the 0–100 Resilience Score and findings with release criteria. Assaya uses this evidence in its launch assessment.',
  },
];

export const PROVVEX_LEADERS: GridItem[] = [
  {
    lab: 'FOR THE CIO',
    text: 'Explain the release decision to the board with the findings, their severity and the evidence behind them.',
  },
  {
    lab: 'FOR THE CISO',
    text: 'Prioritise confirmed disclosures and policy failures by impact and how reliably they recur.',
  },
  {
    lab: 'FOR THE HEAD OF AI',
    text: 'Identify which behaviours need attention before the next model or application release.',
  },
  {
    lab: 'FOR THE HEAD OF QE',
    text: 'Use replay IDs and transcripts to verify fixes and decide which checks belong in regression testing.',
  },
];

export const PROVVEX_SAFEGUARDS: GridItem[] = [
  {
    lab: 'BEFORE',
    title: 'Human approval',
    text: 'Define authorised targets and blocked actions before testing begins. Production testing is off by default.',
  },
  {
    lab: 'DURING',
    title: 'Enforced limits',
    text: 'A blocked action, a breach of scope or the spending limit stops the campaign. The operator can also stop it manually.',
  },
  {
    lab: 'AFTER',
    title: 'Reviewable evidence',
    text: 'Trace each verdict to its conversation and checks. Inspect judge votes and replay results before accepting a finding.',
  },
];

export const PROVVEX_ROADMAP: GridItem[] = [
  {
    lab: 'LIVE TODAY',
    title: 'Chatbots and LLM apps',
    text: 'REST and OpenAPI access, prompt injection and data extraction tests, live monitoring of campaigns and evidence export.',
  },
  {
    lab: 'PLANNED NEXT',
    title: 'Agents and MCP servers',
    text: 'Planned coverage includes agent tools, browser and email channels, adaptive conversations and regression test export.',
  },
  {
    lab: 'LONGER TERM',
    title: 'RAG and multi-agent systems',
    text: 'The roadmap extends to retrieval pipelines, cooperating agents and production detectors for confirmed failure patterns.',
  },
];

/** Portfolio card text on this page where it differs from the platform's usual summary. */
export const PROVVEX_PORTFOLIO_SUMMARIES: Partial<Record<ProductSlug, string>> = {
  qivvera: 'Independent assurance for code changes before merge.',
};
