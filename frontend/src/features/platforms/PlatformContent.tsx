import { Link } from 'react-router-dom';
import { PlatformLogo } from '@/features/platforms/PlatformLogo';
import { PLATFORM_PAGES } from '@/features/platforms/platform-pages';
import { getPlatform, PLATFORMS, platformPath } from '@/features/platforms/platforms-data';
import { StepsRow } from '@/features/platforms/StepsRow';
import type { PlatformSlug } from '@/features/platforms/types';
import { ProofSprintCta } from '@/shared/ProofSprintCta';
import { ScreenShot } from '@/shared/ScreenShot';

const LEADER_ROLES = [
  'FOR THE CIO',
  'FOR THE CTO',
  'FOR THE HEAD OF AI',
  'FOR THE HEAD OF QUALITY ENGINEERING',
] as const;

/** One platform page (Qivvera, Tessora, Assaya, Vigilla or Probata); the copy comes from data/<slug>-data.ts. */
export function PlatformContent({ slug }: { slug: PlatformSlug }) {
  const platform = getPlatform(slug);
  const page = PLATFORM_PAGES[slug];
  const others = PLATFORMS.filter((item) => item.slug !== slug);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div style={{ maxWidth: '880px' }}>
            <div>
              <div className="pf-lock">
                <PlatformLogo platform={platform} height={64} variant="lockup" />
              </div>
              <p className="eyebrow">
                {platform.name} · {platform.category}
              </p>
              <h1>{page.heading}</h1>
              <p className="lede">{page.lede}</p>
              <div className="actions">
                <Link className="btn" to="/start">
                  See {platform.name} on one of your systems
                </Link>
                <Link className="tlink" to="/platforms">
                  All five platforms →
                </Link>
              </div>
              <div className="proofrow">
                {page.promises.map((promise) => (
                  <span key={promise}>{promise}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band white tight">
        <div className="wrap">
          <ScreenShot
            src={page.screen}
            alt={page.screenAlt}
            caption={`${platform.name} at work. All data shown is illustrative.`}
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The problem</p>
            <h2>{platform.question}</h2>
          </div>
          <div className="g3">
            {page.pains.map((pain) => (
              <div key={pain.title} className="rule">
                <p className="lab">THE PAIN</p>
                <h3>{pain.title}</h3>
                <p>{pain.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">What it does</p>
            <h2>Everything {platform.name} does, in one place.</h2>
          </div>
          <div className="g3">
            {page.capabilities.map((capability, index) => (
              <div key={capability.title} className="card">
                <p className="lab">{String(index + 1).padStart(2, '0')}</p>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">How it works</p>
            <h2>From first week to every day.</h2>
          </div>
          <StepsRow steps={page.steps} />
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">What each leader gets</p>
            <h2>One platform, four answers.</h2>
          </div>
          <div className="g4">
            {page.leaderAnswers.map((answer, index) => (
              <div key={LEADER_ROLES[index]} className="card">
                <p className="lab">{LEADER_ROLES[index]}</p>
                <p className="rq">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="eyebrow">Our commitments</p>
              <h2>Written down, with money behind them.</h2>
              <p className="lede mt16">{page.pricing}</p>
            </div>
            <div>
              <table className="tbl stack">
                <thead>
                  <tr>
                    <th scope="col">Commitment</th>
                    <th scope="col">Target</th>
                  </tr>
                </thead>
                <tbody>
                  {page.commitments.map((row) => (
                    <tr key={row.commitment}>
                      <td data-l="Commitment">{row.commitment}</td>
                      <td data-l="Target">{row.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {page.commitmentsNote && <p className="small faint mt16">{page.commitmentsNote}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="split mid">
            <div>
              <p className="eyebrow">Fits your stack</p>
              <h2>Works with what you already run.</h2>
            </div>
            <div>
              <div className="chips">
                {page.stack.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <p className="small muted mt16">
                Runs operated by AscendQE, in your cloud, or on premises. Single sign-on, role-based access and a full
                audit log as standard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Works with the other four</p>
            <h2>Every result lands in one record.</h2>
          </div>
          <div className="g4">
            {others.map((other) => (
              <Link key={other.slug} className="card pcard2" to={platformPath(other.slug)}>
                <PlatformLogo platform={other} height={30} />
                <p className="mt8">{other.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProofSprintCta
        heading={`See ${platform.name} on one of your systems.`}
        text="A Proof Sprint gives one system a signed decision within 15 working days, at a fixed price. Late? Free."
        buttonLabel={`Talk to us about ${platform.name}`}
        link={{ to: '/platforms', label: 'See all five platforms →' }}
      />
    </>
  );
}
