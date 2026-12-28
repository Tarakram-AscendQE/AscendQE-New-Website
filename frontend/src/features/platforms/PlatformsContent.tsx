import { Link } from 'react-router-dom';
import systemImage from '@/assets/platforms/six-platforms.webp';
import { PlatformLogo } from '@/features/platforms/PlatformLogo';
import { getProduct, platformPath, PRODUCTS } from '@/features/platforms/platforms-data';
import { StepsRow } from '@/features/platforms/StepsRow';
import type { PlatformStep, ProductSlug } from '@/features/platforms/types';
import { BandSection } from '@/shared/BandSection';
import { ItemGrid, type GridItem } from '@/shared/ItemGrid';
import { ProofSprintCta } from '@/shared/ProofSprintCta';

/** Card text on this page where it differs from the product's usual one-line summary. */
const CARD_SUMMARIES: Partial<Record<ProductSlug, string>> = {
  assaya: 'Assaya combines behavioural evaluations with Provvex findings for a signed Ship, Fix or Stop decision.',
};

const LEADER_QUESTIONS: Array<{ role: string; question: string; products: ProductSlug[] }> = [
  {
    role: 'CIO',
    question: '"Can I defend this release, and this AI, to the board and the regulator?"',
    products: ['qivvera', 'assaya', 'probata', 'provvex'],
  },
  {
    role: 'CTO',
    question: '"Can we keep shipping at AI speed without paying for it in incidents?"',
    products: ['qivvera', 'tessora', 'vigilla', 'provvex'],
  },
  {
    role: 'CISO',
    question: '"Can an agent expose sensitive data or act beyond its permissions?"',
    products: ['assaya', 'provvex', 'probata'],
  },
  {
    role: 'HEAD OF AI',
    question: '"Is this agent ready, and is it still behaving after launch?"',
    products: ['assaya', 'vigilla', 'probata', 'provvex'],
  },
  {
    role: 'HEAD OF QUALITY ENGINEERING',
    question: '"How do we test what AI builds, and what AI is?"',
    products: ['tessora', 'qivvera', 'assaya'],
  },
];

const DIFFERENCES: GridItem[] = [
  {
    title: 'Independent by design',
    text: 'An independent reviewer weighs the evidence, including adversarial findings from Provvex. The reviewer who signs the decision did not run the tests.',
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

const DEPLOYMENT: GridItem[] = [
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
    text: 'For an AI agent, agree on a business rule, test it under pressure with Provvex and receive the evidence with Assaya’s signed decision. Fixed price. Late? Free.',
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

/** The Platforms overview: the six products, who each one is for, and how to start. */
export function PlatformsContent() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div style={{ maxWidth: '880px' }}>
            <div>
              <p className="eyebrow">The AscendQE Proof Platform</p>
              <h1>Six platforms. One standard. One record.</h1>
              <p className="lede">
                Check every code change, test critical journeys and assess AI before and after launch. Within Assaya,
                Provvex puts AI agents through adversarial testing and red teaming. Probata keeps the evidence behind
                each decision.
              </p>
              <div className="actions">
                <Link className="btn" to="/start">
                  Start a Proof Sprint
                </Link>
                <a className="tlink" href="#six">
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
          <figure className="pdiagram">
            <a href={systemImage} target="_blank" rel="noopener" title="View full-size diagram">
              <img
                src={systemImage}
                width={2048}
                height={1235}
                alt="AscendQE’s six platforms under PS-1. Provvex provides AI adversarial testing and red teaming within Assaya. Qivvera, Tessora, Assaya and Vigilla feed evidence into Probata."
              />
            </a>
          </figure>
        </div>
      </section>

      <BandSection eyebrow="The six platforms" heading="Each one answers a question a leader already asks.">
        <div className="g3 pgrid" id="six">
          {PRODUCTS.map((product) => (
            <Link key={product.slug} className="card pcard2" to={platformPath(product.slug)}>
              <p className="lab">{[product.area, product.category].filter(Boolean).join(' · ').toUpperCase()}</p>
              <PlatformLogo platform={product} height={40} />
              <h3 className="mt16">{product.question}</h3>
              <p>{CARD_SUMMARIES[product.slug] ?? product.summary}</p>
              <span className="more">Explore {product.name} →</span>
            </Link>
          ))}
        </div>
      </BandSection>

      <BandSection eyebrow="Built for the people who sign off" heading="Start from your question." tone="white">
        <div className="g2 two leaders">
          {LEADER_QUESTIONS.map((leader) => (
            <div key={leader.role} className="card">
              <p className="lab">{leader.role}</p>
              <h3>{leader.question}</h3>
              <div className="minilogos">
                {leader.products.map((slug) => (
                  <PlatformLogo key={slug} platform={getProduct(slug)} height={24} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </BandSection>

      <BandSection eyebrow="What makes it different" heading="Proof, not activity.">
        <ItemGrid kind="rule" className="g4" items={DIFFERENCES} />
      </BandSection>

      <BandSection
        eyebrow="Run it your way"
        heading="Your environment, your data, your assets."
        lede="Every platform runs the way your risk and security teams need, and everything we produce stays yours."
        tone="ink"
      >
        <ItemGrid kind="rule" items={DEPLOYMENT} />
        <div className="mt32">
          <div className="chips">
            {SECURITY.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </BandSection>

      <BandSection eyebrow="How to start" heading="One system first. Then grow by result.">
        <StepsRow steps={START_STEPS} />
      </BandSection>

      <ProofSprintCta
        heading="See the platforms on one of your systems."
        text="Choose a release, product or AI system. For an AI proof sprint, see how Provvex findings support a signed decision within 15 working days."
        link={{ to: '#six', label: 'See all six platforms →' }}
      />
    </>
  );
}
