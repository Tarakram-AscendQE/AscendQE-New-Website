import { Link } from 'react-router-dom';
import {
  PROVVEX_CAPABILITIES,
  PROVVEX_LEADERS,
  PROVVEX_PORTFOLIO_SUMMARIES,
  PROVVEX_PROBLEMS,
  PROVVEX_PROMISES,
  PROVVEX_ROADMAP,
  PROVVEX_SAFEGUARDS,
  PROVVEX_SITE,
  PROVVEX_STEPS,
} from '@/features/platforms/data/provvex-data';
import { PlatformHero } from '@/features/platforms/PlatformHero';
import { PLATFORMS, PROVVEX } from '@/features/platforms/platforms-data';
import { ProvvexDemo } from '@/features/platforms/ProvvexDemo';
import { RelatedPlatforms } from '@/features/platforms/RelatedPlatforms';
import { StepsRow } from '@/features/platforms/StepsRow';
import { BandSection } from '@/shared/BandSection';
import { ItemGrid } from '@/shared/ItemGrid';
import { ProofSprintCta } from '@/shared/ProofSprintCta';

/** The Provvex page: AI adversarial testing and red teaming, part of Assaya. */
export function ProvvexContent() {
  return (
    <>
      <PlatformHero
        className="pv-hero"
        platform={PROVVEX}
        logoHeight={42}
        heading="Break it before they do."
        lede={
          <>
            Provvex tests whether your chatbot or LLM application can be persuaded to ignore its rules or reveal
            protected data. Part of <Link to="/platforms/assaya">Assaya</Link>, it gives release teams repeatable
            findings and the evidence behind each verdict.
          </>
        }
        buttonLabel="Start a Provvex Proof Sprint"
        link={
          <a className="tlink" href={PROVVEX_SITE} target="_blank" rel="noopener">
            Explore Provvex ↗
          </a>
        }
        promises={PROVVEX_PROMISES}
      />

      <section className="band white tight">
        <div className="wrap">
          <ProvvexDemo />
        </div>
      </section>

      <BandSection eyebrow="The problem" heading="Can your chatbot keep a secret under pressure?">
        <ItemGrid kind="rule" items={PROVVEX_PROBLEMS} />
      </BandSection>

      <BandSection eyebrow="What it does" heading="What Provvex tests and how it verifies a finding." tone="white">
        <ItemGrid items={PROVVEX_CAPABILITIES} />
      </BandSection>

      <BandSection eyebrow="How it works" heading="From an approved scope to a release decision.">
        <StepsRow steps={PROVVEX_STEPS} />
      </BandSection>

      <BandSection eyebrow="What each leader gets" heading="One campaign, four decisions." tone="white">
        <ItemGrid className="g4" items={PROVVEX_LEADERS} />
      </BandSection>

      <BandSection eyebrow="Campaign safeguards" heading="You control the scope, spend and stop decision.">
        <ItemGrid kind="rule" items={PROVVEX_SAFEGUARDS} />
      </BandSection>

      <BandSection eyebrow="Fits your stack" heading="Available today and on the roadmap." tone="white">
        <ItemGrid items={PROVVEX_ROADMAP} />
      </BandSection>

      <BandSection eyebrow="The AscendQE portfolio" heading="Provvex is part of Assaya.">
        <RelatedPlatforms platforms={PLATFORMS} className="g3 related" summaries={PROVVEX_PORTFOLIO_SUMMARIES} />
      </BandSection>

      <ProofSprintCta
        heading="What will your chatbot reveal?"
        text="Start with one LLM application. Get a Resilience Score, ranked findings and an evidence pack for your release review."
        buttonLabel="Start a Provvex Proof Sprint"
        link={{ to: '/platforms#six', label: 'See all platforms →' }}
      />
    </>
  );
}
