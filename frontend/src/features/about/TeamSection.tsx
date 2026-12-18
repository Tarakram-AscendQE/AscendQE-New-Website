/*import type { CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import { TEAM, type TeamMemberData } from '@/features/about/leadership-data';
import { useInView } from '@/hooks/use-in-view';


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
}*/

/*import { useEffect, useState, type CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import { TEAM, type TeamMemberData } from '@/features/about/leadership-data';
import { useInView } from '@/hooks/use-in-view';

const step = (index: number) => ({ '--i': index }) as CSSProperties;

function TeamCard({
  person,
  index,
  isWideScreen,
  selected,
  hasSelection,
  onSelect,
}: {
  person: TeamMemberData;
  index: number;
  isWideScreen: boolean;
  selected: boolean;
  hasSelection: boolean;
  onSelect: () => void;
}) {
  const cardClassName = [
    'team-card',
    isWideScreen && selected ? 'team-card--selected' : '',
    isWideScreen && hasSelection && !selected ? 'team-card--muted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      id={person.id}
      className={cardClassName}
      style={step(index)}
      aria-labelledby={`${person.id}-name`}
    >
      <div className="team-photo">
        <img
          src={person.photo}
          alt={`Portrait of ${person.name}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="team-content">
        <p className="team-discipline">{person.discipline}</p>
        <h3 id={`${person.id}-name`}>{person.name}</h3>
        <p className="team-role">{person.role}</p>
        <div className="team-rule" aria-hidden="true" />
        <h4 className="team-statement">{person.statement}</h4>
        <p className="team-intro">{person.intro}</p>

        {isWideScreen ? (
          <div className="team-details">
            <button
              className="team-details-trigger"
              type="button"
              aria-expanded={selected}
              aria-controls="team-perspective-panel"
              onClick={onSelect}
            >
              {selected ? 'Hide full perspective' : 'Read full perspective'}
              <ChevronDown aria-hidden="true" />
            </button>
          </div>
        ) : (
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
        )}
      </div>
    </article>
  );
}

export function TeamSection() {
  const { ref, state } = useInView<HTMLDivElement>(0.1);
  const [isWideScreen, setIsWideScreen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<TeamMemberData | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1000px)');

    const updateScreenSize = () => {
      setIsWideScreen(mediaQuery.matches);

      if (!mediaQuery.matches) {
        setSelectedPerson(null);
      }
    };

    updateScreenSize();
    mediaQuery.addEventListener('change', updateScreenSize);

    return () => mediaQuery.removeEventListener('change', updateScreenSize);
  }, []);

  const handleSelect = (person: TeamMemberData) => {
    setSelectedPerson((current) => (current?.id === person.id ? null : person));
  };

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
            <TeamCard
              key={person.id}
              person={person}
              index={index}
              isWideScreen={isWideScreen}
              selected={selectedPerson?.id === person.id}
              hasSelection={selectedPerson !== null}
              onSelect={() => handleSelect(person)}
            />
          ))}
        </div>

        {isWideScreen && selectedPerson && (
          <section
            id="team-perspective-panel"
            className="team-perspective-panel"
            aria-label={`${selectedPerson.name}'s full perspective`}
            aria-live="polite"
          >
            <div className="team-perspective">
              {selectedPerson.perspective.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}*/

import { useEffect, useState, type CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import { TEAM, type TeamMemberData } from '@/features/about/leadership-data';
import { useInView } from '@/hooks/use-in-view';

const step = (index: number) => ({ '--i': index }) as CSSProperties;

function TeamCard({
  person,
  index,
  isWideScreen,
  selected,
  hasSelection,
  onSelect,
}: {
  person: TeamMemberData;
  index: number;
  isWideScreen: boolean;
  selected: boolean;
  hasSelection: boolean;
  onSelect: () => void;
}) {
  const cardClassName = [
    'team-card',
    isWideScreen && selected ? 'team-card--selected' : '',
    isWideScreen && hasSelection && !selected ? 'team-card--muted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      id={person.id}
      className={cardClassName}
      style={step(index)}
      aria-labelledby={`${person.id}-name`}
    >
      <div className="team-photo">
        <img
          src={person.photo}
          alt={`Portrait of ${person.name}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="team-content">
        <p className="team-discipline">{person.discipline}</p>
        <h3 id={`${person.id}-name`}>{person.name}</h3>
        <p className="team-role">{person.role}</p>
        <div className="team-rule" aria-hidden="true" />
        <h4 className="team-statement">{person.statement}</h4>
        <p className="team-intro">{person.intro}</p>

        {isWideScreen ? (
          <div className="team-details">
            <button
              className="team-details-trigger"
              type="button"
              aria-expanded={selected}
              aria-controls="team-perspective-panel"
              onClick={onSelect}
            >
              {selected ? 'Hide full perspective' : 'Read full perspective'}
              <ChevronDown aria-hidden="true" />
            </button>
          </div>
        ) : (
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
        )}
      </div>
    </article>
  );
}

export function TeamSection() {
  const { ref, state } = useInView<HTMLDivElement>(0.1);
  const [isWideScreen, setIsWideScreen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<TeamMemberData | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1000px)');

    const updateScreenSize = () => {
      setIsWideScreen(mediaQuery.matches);

      if (!mediaQuery.matches) {
        setSelectedPerson(null);
      }
    };

    updateScreenSize();
    mediaQuery.addEventListener('change', updateScreenSize);

    return () => mediaQuery.removeEventListener('change', updateScreenSize);
  }, []);

  const handleSelect = (person: TeamMemberData) => {
    setSelectedPerson((current) => (current?.id === person.id ? null : person));
  };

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
            <TeamCard
              key={person.id}
              person={person}
              index={index}
              isWideScreen={isWideScreen}
              selected={selectedPerson?.id === person.id}
              hasSelection={selectedPerson !== null}
              onSelect={() => handleSelect(person)}
            />
          ))}
        </div>

        {isWideScreen && selectedPerson && (
          <section
            id="team-perspective-panel"
            className="team-perspective-panel"
            aria-label={`${selectedPerson.name}'s full perspective`}
            aria-live="polite"
          >
            <div className="team-perspective">
              {selectedPerson.perspective.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}