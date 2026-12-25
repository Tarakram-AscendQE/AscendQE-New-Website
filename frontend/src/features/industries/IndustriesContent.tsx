import { Link } from 'react-router-dom';
import { INDUSTRIES, industryPath } from '@/features/industries/industries-data';
import { ProofSprintCta } from '@/shared/ProofSprintCta';
import type { TitledText } from '@/types/content';

const SHARED_QUESTIONS: TitledText[] = [
  {
    title: 'Is this change safe to ship?',
    text: "Core banking, a payer's prior authorization API or a SaaS billing flow: every change needs the same independent bar.",
  },
  {
    title: 'Is this AI ready, and still behaving?',
    text: 'Claims agents, clinical summarisers and in-product copilots all need a signed decision before launch and daily scoring after it.',
  },
  {
    title: 'Where is the evidence?',
    text: 'Examiners, inspectors and enterprise customers ask for proof in different formats. One record answers them all.',
  },
];

/** The Industries overview: the three industries and what they share. */
export function IndustriesContent() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div style={{ maxWidth: '880px' }}>
            <div>
              <p className="eyebrow">Industries</p>
              <h1>Three industries where proof isn't optional.</h1>
              <p className="lede">
                Regulators, auditors and enterprise customers already ask these industries for evidence. We produce it,
                in the language of each domain, for India's GCCs and for enterprise IT in India and the US.
              </p>
              <div className="actions">
                <Link className="btn" to="/start">
                  Start a Proof Sprint
                </Link>
                <Link className="tlink" to="/platforms">
                  See the platforms →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="g3">
            {INDUSTRIES.map((industry) => (
              <Link key={industry.slug} className="card ind-card" to={industryPath(industry.slug)}>
                <img src={industry.image} alt={industry.imageAlt} loading="lazy" />
                <p className="lab mt16">{industry.name.toUpperCase()}</p>
                <h3>{industry.heading}</h3>
                <p>{industry.summary}</p>
                <span className="more">Explore {industry.shortName} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">What every domain shares</p>
            <h2>The same three questions, in three dialects.</h2>
          </div>
          <div className="g3">
            {SHARED_QUESTIONS.map((item) => (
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
            <p className="eyebrow">For GCCs in India</p>
            <h2>Become the centre headquarters trusts to sign off.</h2>
            <p className="lede">
              Each industry page shows how a global capability centre can own AI-era quality for headquarters: trained
              engineers, a first signed decision in 15 days, and a platform the centre runs as its own.
            </p>
          </div>
        </div>
      </section>

      <ProofSprintCta
        heading="Start with one system in your domain."
        text="A Proof Sprint gives one system a signed decision within 15 working days, at a fixed price. Late? Free."
        link={{ to: '/platforms', label: 'See all five platforms →' }}
      />
    </>
  );
}
