// Copy for the Qivvera page, from the AscendQE Platforms and Industries pack (COPY.md).
import screen from '@/assets/platforms/qivvera-screen.webp';
import type { PlatformPageData } from '@/features/platforms/types';

export const QIVVERA_PAGE: PlatformPageData = {
  heading: 'Every change, independently assured before it merges.',
  lede: 'AI assistants and coding agents have multiplied the changes reaching your main branch. Qivvera puts every one of them, human or AI-written, through the same independent bar in under ten minutes, explains every block in plain words, and records who approved what, and why.',
  promises: ['Under 10 minutes per change', 'Every block explained', 'Appeals answered in 1 business day'],
  screen,
  screenAlt:
    'Qivvera change queue: six pull requests with risk scores; three blocked, one because its tests miss 4 of 9 injected faults. Illustrative data.',
  pains: [
    {
      title: 'More code, same reviewers',
      text: 'AI-assisted changes arrive faster than senior engineers can read them. Review becomes a rubber stamp, and defects slip through on volume alone.',
    },
    {
      title: 'Risky by default',
      text: "In Veracode's 2026 research, 44% of AI code-generation tasks produced code with a risky security flaw. A passing build says nothing about that.",
    },
    {
      title: 'No answer for the auditor',
      text: 'When an incident or an ITGC audit asks who approved a change and on what evidence, the trail is scattered across pull requests, chat threads and tickets.',
    },
  ],
  capabilities: [
    {
      title: 'Change risk map',
      text: 'Scores every pull request for blast radius: the journeys it touches, payment and identity paths, personal data, and the services downstream. High-risk changes get the deepest checks.',
    },
    {
      title: 'Provenance on every change',
      text: 'Tells human, AI-assisted and agent-written changes apart, and reports defect and vulnerability rates for each, so you know what AI is actually adding to your codebase.',
    },
    {
      title: 'Tests that are proven, not just green',
      text: 'Mutation testing on the changed lines shows whether the tests would catch a real fault. "Tests pass but miss 4 of 9 injected faults" blocks a merge.',
    },
    {
      title: 'Security and supply-chain gates',
      text: 'Secrets, injection patterns, vulnerable or unlicensed dependencies, and SBOM changes, tuned to your history until the false-alarm rate is low enough to trust.',
    },
    {
      title: 'AI changes treated as code',
      text: 'Prompt edits, model-version bumps, retrieval-index updates and agent tool permissions go through the gate like any code change, with an AI behaviour check attached.',
    },
    {
      title: 'A change certificate',
      text: 'Every merge gets a signed record: what was checked, the evidence IDs, who approved it. It flows into Probata as change-management evidence for SOX, SOC 2, DORA and RBI audits.',
    },
  ],
  steps: [
    {
      when: 'Week 1',
      title: 'Baseline',
      text: 'We measure defect, vulnerability and churn rates for AI-assisted and human changes from your own history.',
    },
    {
      when: 'Week 2',
      title: 'Design the gates',
      text: 'Static analysis, secrets, dependencies, mutation tests and an explaining review agent, set to your risk map.',
    },
    {
      when: 'Weeks 3–4',
      title: 'Tune until trusted',
      text: 'Gates are calibrated on your history. We publish the false-alarm rate, because a gate developers ignore is not evidence.',
    },
    {
      when: 'Every day',
      title: 'Assure every change',
      text: 'Pass or block in under ten minutes, with the reason and a suggested fix in the pull request.',
    },
  ],
  leaderAnswers: [
    'An auditable answer to "who approved this change, and on what evidence?" for every release, without slowing delivery.',
    'Keep the speed AI gives your engineers, and stop paying the defect bill that comes with it.',
    'Prompts, model versions and agent permissions change under control, with a behaviour check on each one.',
    'Tests proven by mutation, not coverage theatre, and a gate your developers actually trust.',
  ],
  pricing: 'Priced per repository, per month. Never per hour. Every engagement starts with a fixed-price Proof Sprint.',
  commitments: [
    { commitment: 'Pass or block on every pull request', target: 'Under 10 minutes' },
    { commitment: 'Every block explained in the pull request', target: 'Always, with a suggested fix' },
    { commitment: 'Developer appeal answered', target: 'Within 1 business day' },
    { commitment: 'False-alarm rate measured and reported', target: 'Every month' },
  ],
  stack: ['GitHub', 'GitLab', 'Azure DevOps', 'Bitbucket', 'Jenkins', 'GitHub Actions', 'Jira', 'Slack and Teams'],
};
