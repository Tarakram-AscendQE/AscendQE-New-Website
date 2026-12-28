import { Link } from 'react-router-dom';
import { PlatformHero } from '@/features/platforms/PlatformHero';
import { PLATFORM_PAGES } from '@/features/platforms/platform-pages';
import { getPlatform, PLATFORMS } from '@/features/platforms/platforms-data';
import { RelatedPlatforms } from '@/features/platforms/RelatedPlatforms';
import { StepsRow } from '@/features/platforms/StepsRow';
import type { PlatformSlug } from '@/features/platforms/types';
import { BandSection } from '@/shared/BandSection';
import { ItemGrid } from '@/shared/ItemGrid';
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
      <PlatformHero
        platform={platform}
        heading={page.heading}
        lede={page.lede}
        buttonLabel={`See ${platform.name} on one of your systems`}
        link={
          <Link className="tlink" to="/platforms">
            All five platforms →
          </Link>
        }
        promises={page.promises}
      />

      <section className="band white tight">
        <div className="wrap">
          <ScreenShot
            src={page.screen}
            alt={page.screenAlt}
            caption={`${platform.name} at work. All data shown is illustrative.`}
          />
        </div>
      </section>

      <BandSection eyebrow="The problem" heading={platform.question}>
        <ItemGrid
          kind="rule"
          items={page.pains.map((pain) => ({ lab: 'THE PAIN', title: pain.title, text: pain.text }))}
        />
      </BandSection>

      <BandSection eyebrow="What it does" heading={`Everything ${platform.name} does, in one place.`} tone="white">
        <ItemGrid
          items={page.capabilities.map((capability, index) => ({
            lab: String(index + 1).padStart(2, '0'),
            title: capability.title,
            text: capability.text,
          }))}
        />
      </BandSection>

      <BandSection eyebrow="How it works" heading="From first week to every day.">
        <StepsRow steps={page.steps} />
      </BandSection>

      <BandSection eyebrow="What each leader gets" heading="One platform, four answers." tone="white">
        <ItemGrid
          className="g4"
          textClassName="rq"
          items={page.leaderAnswers.map((answer, index) => ({ lab: LEADER_ROLES[index], text: answer }))}
        />
      </BandSection>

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

      <BandSection eyebrow="Works with the other four" heading="Every result lands in one record.">
        <RelatedPlatforms platforms={others} className="g4" />
      </BandSection>

      <ProofSprintCta
        heading={`See ${platform.name} on one of your systems.`}
        text="A Proof Sprint gives one system a signed decision within 15 working days, at a fixed price. Late? Free."
        buttonLabel={`Talk to us about ${platform.name}`}
        link={{ to: '/platforms', label: 'See all five platforms →' }}
      />
    </>
  );
}
