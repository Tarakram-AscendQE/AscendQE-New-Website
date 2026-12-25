// Copy for the Assaya page, from the AscendQE Platforms and Industries pack (COPY.md).
import screen from '@/assets/platforms/assaya-screen.webp';
import type { PlatformPageData } from '@/features/platforms/types';

export const ASSAYA_PAGE: PlatformPageData = {
  heading: 'Should this AI go live? A signed answer, with the proof.',
  lede: 'A good demo is not evidence. Assaya tests your LLM features and AI agents against limits your team agrees before testing starts: accuracy, safety, attacks, tool use and hand-offs. A principal who did not run the tests signs Ship, Fix or Stop, and every finding can be rerun from its evidence ID.',
  promises: ['Decision on the agreed date', 'Signer independent of testing', 'Every finding reproducible'],
  screen,
  screenAlt:
    'Assaya release decision for a claims assistant: verdict Fix, five limits with results and 95% confidence intervals, red-team results and one finding with reproduce steps. Illustrative data.',
  pains: [
    {
      title: 'A demo is not evidence',
      text: 'AI fails in new ways: invented answers, hidden-instruction attacks, unsafe actions, and answers that change from one run to the next. Traditional test cases do not catch them.',
    },
    {
      title: 'Nobody signs',
      text: "In LangChain's survey of more than 1,300 practitioners, 57% said they already have agents in production. Few can show who decided each one was ready, and on what evidence.",
    },
    {
      title: 'Projects stall at go-live',
      text: 'Gartner predicts that over 40% of agentic AI projects will be cancelled by the end of 2027, citing costs, unclear value and weak risk controls.',
    },
  ],
  capabilities: [
    {
      title: 'Behaviour specification',
      text: 'Writes down what "fit to launch" means before any testing: limits for accuracy, invented facts, hand-offs, forbidden actions and cost, each with a stated confidence.',
    },
    {
      title: 'Eval studio',
      text: 'Builds evaluation sets from your own domain: golden cases, edge cases and adversarial cases. Automated judges are calibrated against human graders, and every result states its sample size and confidence.',
    },
    {
      title: 'Red team on demand',
      text: 'Adversary attacks the system the way real users and attackers will: direct and indirect prompt injection, jailbreaks, data leakage, cross-tenant probes and tool misuse, mapped to the OWASP Top 10 for LLM applications.',
    },
    {
      title: 'Agent path testing',
      text: 'Tests whole task paths, not single answers: tool permissions, multi-step plans, hand-offs to people, runaway loops and safe failure when a tool returns rubbish.',
    },
    {
      title: 'Model and prompt comparison',
      text: 'Runs candidate models, prompts and retrieval settings side by side on your evals, with quality, latency and cost per task, so the switch decision is made on evidence.',
    },
    {
      title: 'The signed verdict',
      text: 'Ship, Fix or Stop, signed by an independent principal, with an expiry at the next change. You keep the eval set for every release that follows.',
    },
  ],
  steps: [
    {
      when: 'Days 1–3',
      title: 'Agree the limits',
      text: 'Your product, risk and engineering leads sign off what ready means, with thresholds and confidence.',
    },
    {
      when: 'Days 4–10',
      title: 'Test and attack',
      text: 'Eval runs, red teaming and agent path tests against those limits, with every result recorded.',
    },
    {
      when: 'Days 11–14',
      title: 'Fix what matters',
      text: 'Each gap gets a specific fix and a re-test against the same limits.',
    },
    {
      when: 'Day 15',
      title: 'Signed decision',
      text: 'Ship, Fix or Stop, the proof behind it, and a priced plan for what comes next.',
    },
  ],
  leaderAnswers: [
    'One page that tells the board whether an AI system is ready, signed by someone accountable who did not build or test it.',
    'Launch dates held by evidence instead of debated in meetings, and model choices made on numbers.',
    "Your team's work judged fairly against limits agreed up front, not against whoever shouts loudest after a bad demo.",
    'A repeatable method for testing what does not answer the same way twice, and an eval set your team owns.',
  ],
  pricing: 'Fixed price per AI release. Never per hour. Every engagement starts with a fixed-price Proof Sprint.',
  commitments: [
    { commitment: 'Decision delivered', target: 'On the agreed date, or the fee drops 20%' },
    { commitment: 'Every finding reproducible from its evidence ID', target: 'Always' },
    { commitment: 'Signer independent of the testing', target: 'Always, and you may add your own' },
    { commitment: 'Eval set handed over', target: 'With every verdict' },
  ],
  stack: [
    'Hosted model APIs',
    'Open-weight models',
    'RAG pipelines',
    'Agent frameworks',
    'MCP tool servers',
    'Voice and chat channels',
  ],
};
