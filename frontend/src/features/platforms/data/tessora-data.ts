// Copy for the Tessora page, from the AscendQE Platforms and Industries pack (COPY.md).
import screen from '@/assets/platforms/tessora-screen.webp';
import type { PlatformPageData } from '@/features/platforms/types';

export const TESSORA_PAGE: PlatformPageData = {
  heading: 'Your critical journeys, covered by agents, approved by engineers.',
  lede: 'Tessora maps the customer journeys that matter, has AI agents write and maintain the tests, and has a senior engineer approve every one. Full regression runs in under 30 minutes, coverage is counted against the scenarios you signed off, and every test lives in your own repositories.',
  promises: [
    'Regression under 30 minutes',
    'Every agent-written test human-approved',
    'Tests stay in your repositories',
  ],
  screen,
  screenAlt:
    "Tessora journey map for retail lending: coverage per journey against agreed scenarios, full regression in 24 minutes, and the day's agent activity. Illustrative data.",
  pains: [
    {
      title: 'Suites that slow you down',
      text: 'Release frequency went up; the regression suite did not get faster. Teams skip it, or wait hours for it, and both are expensive.',
    },
    {
      title: 'Maintenance eats the budget',
      text: 'Every UI release breaks selectors and flaky tests block the pipeline. Engineers spend their week repairing scripts instead of finding risk.',
    },
    {
      title: 'Coverage nobody can read',
      text: 'Reports count tests and pass rates. No one can say which customer journeys are covered and which are not.',
    },
  ],
  capabilities: [
    {
      title: 'Journey graph',
      text: 'Builds a map of your critical business journeys from requirements, analytics and production traces. Each journey carries the scenarios your product owners sign off.',
    },
    {
      title: 'The agent bench',
      text: 'Scout maps what a change touches, Scribe drafts tests in your frameworks, Medic repairs broken selectors and quarantines flaky tests with a root cause. A senior engineer approves every test before it merges.',
    },
    {
      title: 'Change-aware runs',
      text: 'Runs the tests a change touches first, in minutes, then the full regression in parallel, in under 30 minutes.',
    },
    {
      title: 'Test data on demand',
      text: 'Privacy-safe synthetic data and service virtualisation, so tests never need production personal data or a fragile shared environment.',
    },
    {
      title: 'Web, mobile, API and contracts',
      text: 'UI, API, contract, accessibility and performance checks in one plan, on open-source tools your team already knows.',
    },
    {
      title: 'Coverage you can sign',
      text: 'A one-page monthly report: coverage per journey against agreed scenarios, speed, escaped defects and the gaps, shown rather than hidden.',
    },
  ],
  steps: [
    {
      when: 'Week 1',
      title: 'Agree the journeys',
      text: 'We map your critical journeys with your product owners and agree the scenarios that count.',
    },
    {
      when: 'Weeks 2–4',
      title: 'Agents build, engineers approve',
      text: 'Scribe drafts the tests, a senior engineer reviews each one, and they merge into your repositories.',
    },
    {
      when: 'Week 4 onward',
      title: 'Regression under 30 minutes',
      text: 'Change-aware runs on every merge, full regression in parallel, red results triaged within a day.',
    },
    {
      when: 'Every month',
      title: 'Report on journeys',
      text: 'Coverage, speed and defects per journey, with the gaps and the plan to close them.',
    },
  ],
  leaderAnswers: [
    'Release confidence measured in customer journeys, not test counts, at a predictable cost per journey.',
    'A pipeline that keeps pace with AI-assisted development instead of becoming the bottleneck.',
    'The deterministic journeys around your AI features stay covered while the AI itself is judged by Assaya.',
    'Agents take the volume and the maintenance; your engineers review, design and own the suite.',
  ],
  pricing: 'Priced per journey, per month. Never per hour. Every engagement starts with a fixed-price Proof Sprint.',
  commitments: [
    { commitment: 'Full regression run time', target: "Under 30 minutes, or 10% of that month's fee back" },
    { commitment: 'Red results triaged', target: 'Within 1 business day' },
    { commitment: 'Agent-written tests reviewed by a senior engineer', target: 'Every one, before merge' },
    { commitment: 'Coverage reported against signed-off scenarios', target: 'Every month' },
  ],
  stack: [
    'Playwright',
    'Selenium',
    'Appium',
    'REST and GraphQL',
    'Contract tests',
    'k6',
    'Your CI/CD',
    'Your device cloud',
  ],
};
