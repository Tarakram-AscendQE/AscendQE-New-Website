import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { getIndustry } from '@/features/industries/industries-data';
import { INDUSTRY_PAGES } from '@/features/industries/industry-pages';
import type { IndustrySlug } from '@/features/industries/types';
import { getPlatform, platformPath } from '@/features/platforms/platforms-data';
import { ProofSprintCta } from '@/shared/ProofSprintCta';
import { ScreenShot } from '@/shared/ScreenShot';

/** One industry page (financial services, healthcare or technology); the copy comes from data/<slug>-data.ts. */
export function IndustryContent({ slug }: { slug: IndustrySlug }) {
  const industry = getIndustry(slug);
  const page = INDUSTRY_PAGES[slug];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div style={{ maxWidth: '880px' }}>
            <div>
              <p className="eyebrow">{industry.name}</p>
              <h1>{industry.heading}</h1>
              <p className="lede">{page.lede}</p>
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

      <section className="band white tight">
        <div className="wrap">
          <ScreenShot
            src={industry.image}
            alt={industry.imageAlt}
            caption="What proof looks like in this domain. All data shown is illustrative."
          />
          <div className="mt24">
            <div className="chips">
              {page.segments.map((segment) => (
                <span key={segment}>{segment}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The questions we're asked</p>
            <h2>Your leaders ask one of these before every release.</h2>
          </div>
          <div className="g3">
            {page.questions.map((item) => (
              <div key={item.role} className="rule">
                <p className="lab">{item.role}</p>
                <h3>{item.question}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Where quality engineering breaks</p>
            <h2>The pain points we hear in this domain.</h2>
          </div>
          <div className="g3">
            {page.pains.map((pain) => (
              <div key={pain.title} className="rule">
                <h3>{pain.title}</h3>
                <p>{pain.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Where we work</p>
            <h2>The systems we test, and what we prove.</h2>
          </div>
          <table className="tbl stack">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Systems</th>
                <th scope="col">What we prove</th>
                <th scope="col">Platforms</th>
              </tr>
            </thead>
            <tbody>
              {page.areas.map((row) => (
                <tr key={row.area}>
                  <td data-l="Area">{row.area}</td>
                  <td data-l="Systems">{row.systems}</td>
                  <td data-l="What we prove">{row.proves}</td>
                  <td data-l="Platforms">
                    {row.platforms.map((platformSlug, index) => (
                      <Fragment key={platformSlug}>
                        {index > 0 && ', '}
                        <Link to={platformPath(platformSlug)}>{getPlatform(platformSlug).name}</Link>
                      </Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="band ink">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="eyebrow">Our promises</p>
              <h2>What you can hold us to.</h2>
              <p className="lede mt16">
                Every promise is judged against PS-1, our published standard, and backed by a written commitment in the
                proposal.
              </p>
            </div>
            <ul className="promises">
              {page.promises.map((promise) => (
                <li key={promise}>{promise}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The rules your evidence must serve</p>
            <h2>We produce the evidence. Your counsel decides compliance.</h2>
          </div>
          <table className="tbl stack">
            <thead>
              <tr>
                <th scope="col">Framework</th>
                <th scope="col">What it expects</th>
                <th scope="col">Where our evidence helps</th>
              </tr>
            </thead>
            <tbody>
              {page.rules.map((row) => (
                <tr key={row.framework}>
                  <td data-l="Framework">{row.framework}</td>
                  <td data-l="What it expects">{row.expects}</td>
                  <td data-l="Where our evidence helps">{row.helps}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small faint mt16">
            Mapped, not a legal opinion. Your counsel and advisers decide whether an obligation is met.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="split mid">
            <div>
              <p className="eyebrow">For GCCs in India</p>
              <h2>Become the centre headquarters trusts to sign off.</h2>
            </div>
            <div>
              <p className="lede">{page.gcc[0]}</p>
              <p className="lede mt16">{page.gcc[1]}</p>
            </div>
          </div>
        </div>
      </section>

      <ProofSprintCta
        heading="Start with one system."
        text="A Proof Sprint gives one system a signed decision within 15 working days, at a fixed price. Late? Free."
        link={{ to: '/platforms', label: 'See all five platforms →' }}
      />
    </>
  );
}
