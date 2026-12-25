// Copy for the Vigilla page, from the AscendQE Platforms and Industries pack (COPY.md).
import screen from '@/assets/platforms/vigilla-screen.webp';
import type { PlatformPageData } from '@/features/platforms/types';

export const VIGILLA_PAGE: PlatformPageData = {
  heading: 'Is your AI still behaving? Scored every day, against the limits it launched with.',
  lede: 'AI quality is decided after launch. Providers update models without notice, your data shifts and users find new ways in. Vigilla scores a sample of live answers every day against the same specification the system was released on, has a senior analyst confirm every serious alert, and turns each confirmed failure into a test.',
  promises: [
    'Serious alerts confirmed within 4 hours',
    'Your data stays in your environment',
    'A one-page report every week',
  ],
  screen,
  screenAlt:
    "Vigilla daily quality score over 30 days: a provider model update on day 19 pulls quality below the launch limit; a confirmed severity-1 alert and today's signals. Illustrative data.",
  pains: [
    {
      title: 'Silent model changes',
      text: 'A provider updates the model behind your assistant on a Tuesday. Nothing in your code changed, and nothing in your monitoring noticed.',
    },
    {
      title: "Drift you can't see",
      text: 'Quality erodes slowly, then all at once. By the time complaints arrive, the damage is weeks old.',
    },
    {
      title: 'Dashboards nobody reads',
      text: 'Observability tools collect millions of traces. Nobody owns reading them, so the signal sits next to the noise.',
    },
  ],
  capabilities: [
    {
      title: 'Daily scoring',
      text: 'Live samples scored every day with the same eval rubric used at launch, with human review of the worst cases.',
    },
    {
      title: 'Change radar',
      text: 'Detects provider model-version changes, prompt edits and retrieval-index updates the moment they happen, and opens a re-test.',
    },
    {
      title: 'Human-confirmed alerts',
      text: 'Drift, new failure patterns, policy breaches and cost spikes, confirmed by a senior analyst with a likely cause and a recommended fix.',
    },
    {
      title: 'Guardrail telemetry',
      text: 'Hand-off rate, invented-fact rate, injection attempts, personal-data leaks, refusals, latency and cost per task, per system.',
    },
    {
      title: 'Failure-to-test loop',
      text: 'Every confirmed failure becomes a case in the eval set, so the next release is tested against what really went wrong.',
    },
    {
      title: 'Runs where your data lives',
      text: 'Open tracing deployed in your environment. Samples are scored there, and no customer data leaves it.',
    },
  ],
  steps: [
    {
      when: 'Week 1',
      title: 'Instrument',
      text: 'Open tracing in your environment, connected to the launch specification and eval set.',
    },
    {
      when: 'Every day',
      title: 'Score',
      text: 'Live samples scored against the specification, with human review of the worst cases.',
    },
    {
      when: 'Within 4 hours',
      title: 'Confirm and escalate',
      text: 'Serious alerts confirmed by a senior analyst, with cause and fix, into your incident process.',
    },
    {
      when: 'Every release',
      title: 'Feed back',
      text: 'Confirmed failures become test cases for the next release, through Assaya.',
    },
  ],
  leaderAnswers: [
    'Know every week, in plain words, whether each live AI system is still within the limits the business approved.',
    'Provider updates and silent regressions caught in hours, not discovered by customers.',
    'Production evidence that your systems hold up, and early warning when they do not.',
    'A living eval set built from real failures, quarter after quarter.',
  ],
  pricing: 'Priced per AI system, per month. Never per hour. Every engagement starts with a fixed-price Proof Sprint.',
  commitments: [
    { commitment: 'Severity-1 alert confirmed and escalated', target: 'Within 4 hours' },
    { commitment: 'Severity-2 issue triaged', target: 'Within 1 business day' },
    { commitment: 'One-page report per system', target: 'Every week' },
    { commitment: 'Confirmed failures added to the eval set', target: 'Every one' },
  ],
  stack: ['OpenTelemetry', 'Your log pipeline', 'Datadog', 'Splunk', 'PagerDuty', 'ServiceNow', 'Slack and Teams'],
};
