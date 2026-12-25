import { Link } from 'react-router-dom';

interface ProofSprintCtaProps {
  heading: string;
  text: string;
  /** Label of the button to the Proof Sprint form (/start). */
  buttonLabel?: string;
  /** Secondary link; a `#section` target stays on the current page. */
  link: { to: string; label: string };
}

/** The cobalt closing band: heading and text on the left, "Start a Proof Sprint" and one more link on the right. */
export function ProofSprintCta({ heading, text, buttonLabel = 'Start a Proof Sprint', link }: ProofSprintCtaProps) {
  return (
    <section className="band cobalt">
      <div className="wrap">
        <div className="split mid wide-l">
          <div>
            <h2>{heading}</h2>
            <p className="lede mt16">{text}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
            <Link className="btn" to="/start">
              {buttonLabel}
            </Link>
            {link.to.startsWith('#') ? (
              <a href={link.to} style={{ fontWeight: 600 }}>
                {link.label}
              </a>
            ) : (
              <Link to={link.to} style={{ fontWeight: 600 }}>
                {link.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
