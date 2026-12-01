import type { CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import { TEAM, type TeamMemberData } from '@/features/about/leadership-data';
import { useInView } from '@/hooks/use-in-view';

/** Stagger index for each card's entrance (read by about.css as --i). */
const step = (index: number) => ({ '--i': index }) as CSSProperties;

function TeamCard({ person, index }: { person: TeamMemberData; index: number }) {
  return (
    <article id={person.id} className="team-card" style={step(index)} aria-labelledby={`${person.id}-name`}>
      <div className="team-photo">
        <img src={person.photo} alt={`Portrait of ${person.name}`} loading="lazy" decoding="async" />
      </div>
      <div className="team-content">
        <p className="team-discipline">{person.discipline}</p>
        <h3 id={`${person.id}-name`}>{person.name}</h3>
        <p className="team-role">{person.role}</p>
        <div className="team-rule" aria-hidden="true" />
        <h4 className="team-statement">{person.statement}</h4>
        <p className="team-intro">{person.intro}</p>
        <details className="team-details">
          <summary>
            Read full perspective
            <ChevronDown aria-hidden="true" />
          </summary>
          <div className="team-perspective">
            {person.perspective.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

/** About page "Our people": the leadership team as cards, revealed together with a short stagger. */
export function TeamSection() {
  const { ref, state } = useInView<HTMLDivElement>(0.1);

  return (
    <section className="band team-section" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <div className="team-head">
          <div>
            <p className="eyebrow">Our people</p>
            <h2 id="team-title">The people behind AscendQE.</h2>
          </div>
          <p className="lede">
            Leadership, AI solutions and growth — working together to turn the vision into delivered value.
          </p>
        </div>
        <div ref={ref} className="team-grid" data-reveal={state}>
          {TEAM.map((person, index) => (
            <TeamCard key={person.id} person={person} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
