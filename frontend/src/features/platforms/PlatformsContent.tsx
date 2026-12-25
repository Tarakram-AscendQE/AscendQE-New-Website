import { Link } from 'react-router-dom';
import systemImage from '@/assets/platforms/platform-system.webp';
import { PlatformLogo } from '@/features/platforms/PlatformLogo';
import { getPlatform, PLATFORMS, platformPath } from '@/features/platforms/platforms-data';
import { StepsRow } from '@/features/platforms/StepsRow';
import type { PlatformSlug, PlatformStep } from '@/features/platforms/types';
import { ProofSprintCta } from '@/shared/ProofSprintCta';
import { ScreenShot } from '@/shared/ScreenShot';
import type { TitledText } from '@/types/content';

const LEADER_QUESTIONS: Array<{ role: string; question: string; platforms: PlatformSlug[] }> = [
  {
    role: 'CIO',
    question: '"Can I defend this release, and this AI, to the board and the regulator?"',
    platforms: ['qivvera', 'assaya', 'probata'],
  },
  {
    role: 'CTO',
    question: '"Can we keep shipping at AI speed without paying for it in incidents?"',
    platforms: ['qivvera', 'tessora', 'vigilla'],
  },
  {
    role: 'HEAD OF AI',
    question: '"Is this agent ready, and is it still behaving after launch?"',
    platforms: ['assaya', 'vigilla', 'probata'],
  },
  {
    role: 'HEAD OF QUALITY ENGINEERING',
    question: '"How do we test what AI builds, and what AI is?"',
    platforms: ['tessora', 'qivvera', 'assaya'],
  },
];

const DIFFERENCES: TitledText[] = [
  {
    title: 'Independent by design',
    text: 'The person who signs a decision never did the testing, including our own work.',
  },
  {
    title: 'Agents do the volume',
    text: 'AI agents map, write, repair, attack and assemble. Senior engineers approve what they produce.',
  },
  {
    title: 'One standard',
    text: 'Every platform judges "ready" by PS-1, our published Proof Standard, so you can hold us to it.',
  },
  {
    title: 'One record',
    text: 'Every result carries an evidence ID and lands in Probata. Nothing is a matter of opinion.',
  },
];

const DEPLOYMENT: TitledText[] = [
  {
    title: 'Operated by AscendQE',
    text: 'We run the platforms and the people behind them. You get the decisions, the evidence and the assets.',
  },
  {
    title: 'In your cloud',
    text: 'Deployed in your AWS, Azure or Google Cloud account, inside your network boundary.',
  },
  { title: 'On premises', text: 'For regulated estates that keep everything in their own data centres.' },
];

const SECURITY = [
  'Single sign-on (SAML, OIDC)',
  'Role-based access',
  'Full audit log',
  'Data residency in India, the US or the EU',
  'Your data is never used to train models',
  'Tests and evidence stay in your repositories',
];

const START_STEPS: PlatformStep[] = [
  {
    when: 'Free · half a day',
    title: 'Executive briefing',
    text: 'What AI changes for your teams, and which platform fits first.',
  },
  {
    when: '10–15 working days',
    title: 'Proof Sprint',
    text: 'One system, one signed decision, at a fixed price. Late? Free.',
  },
  {
    when: 'From month two',
    title: 'Add platforms',
    text: 'Each platform priced per result: per repository, journey, AI release, AI system or pack.',
  },
  {
    when: 'Every quarter',
    title: 'One record',
    text: 'Probata shows what was proven, what it cost and what it was worth.',
  },
];

/** The Platforms overview: the five platforms, who each one is for, and how to start. */
export function PlatformsContent() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div style={{ maxWidth: '880px' }}>
            <div>
              <p className="eyebrow">The AscendQE Proof Platform</p>
              <h1>Five platforms. One standard. One record.</h1>
              <p className="lede">
                AI changed how software is built and what software does. Our five platforms prove both: every change
                before it merges, every critical journey, every AI system before launch and every day after it, and one
                record of the evidence for your auditors and your board.
              </p>
              <div className="actions">
                <Link className="btn" to="/start">
                  Start a Proof Sprint
                </Link>
                <a className="tlink" href="#five">
                  Find your platform →
                </a>
              </div>
              <div className="proofrow">
                <span>Agents do the volume</span>
                <span>Engineers approve</span>
                <span>Independent principals sign</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band white tight">
        <div className="wrap">
          <ScreenShot
            src={systemImage}
            alt="The AscendQE Proof Platform: Qivvera for code, Tessora for journeys, Assaya for AI behaviour and Vigilla for production, all feeding Probata, the record, under one standard, PS-1."
            caption="Four platforms along the line from code to production, and one record underneath them all."
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The five platforms</p>
            <h2>Each one answers a question a leader already asks.</h2>
          </div>
          <div className="g3" id="five">
            {PLATFORMS.map((platform) => (
              <Link key={platform.slug} className="card pcard2" to={platformPath(platform.slug)}>
                <p className="lab">{`${platform.area} · ${platform.category}`.toUpperCase()}</p>
                <PlatformLogo platform={platform} height={40} />
                <h3 className="mt16">{platform.question}</h3>
                <p>{platform.summary}</p>
                <span className="more">Explore {platform.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Built for the people who sign off</p>
            <h2>Start from your question.</h2>
          </div>
          <div className="g2 two">
            {LEADER_QUESTIONS.map((leader) => (
              <div key={leader.role} className="card">
                <p className="lab">{leader.role}</p>
                <h3>{leader.question}</h3>
                <div className="minilogos">
                  {leader.platforms.map((slug) => (
                    <PlatformLogo key={slug} platform={getPlatform(slug)} height={26} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">What makes it different</p>
            <h2>Proof, not activity.</h2>
          </div>
          <div className="g4">
            {DIFFERENCES.map((item) => (
              <div key={item.title} className="rule">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band ink">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Run it your way</p>
            <h2>Your environment, your data, your assets.</h2>
            <p className="lede">
              Every platform runs the way your risk and security teams need, and everything we produce stays yours.
            </p>
          </div>
          <div className="g3">
            {DEPLOYMENT.map((item) => (
              <div key={item.title} className="rule">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt32">
            <div className="chips">
              {SECURITY.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">How to start</p>
            <h2>One system first. Then grow by result.</h2>
          </div>
          <StepsRow steps={START_STEPS} />
        </div>
      </section>

      <ProofSprintCta
        heading="See the platforms on one of your systems."
        text="Pick a release, a product or an AI system. Within 15 working days you have a signed decision, and you will have seen every platform at work."
        link={{ to: '#five', label: 'See all five platforms →' }}
      />
    </>
  );
}
