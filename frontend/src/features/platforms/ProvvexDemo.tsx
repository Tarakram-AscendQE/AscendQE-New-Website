import { useState } from 'react';
import { PROVVEX_DEMO } from '@/features/platforms/data/provvex-data';

/** Illustrative Provvex Command Center: campaign metrics and a findings list; pick a finding to see its evidence. */
export function ProvvexDemo() {
  const [selected, setSelected] = useState(0);
  const finding = PROVVEX_DEMO.findings[selected];

  return (
    <>
      <div className="pv-demo">
        <div className="pv-bar">
          <strong>Provvex &nbsp; / &nbsp; Command Center</strong>
          <small>Illustrative campaign</small>
        </div>
        <div className="pv-metrics">
          {PROVVEX_DEMO.metrics.map((metric) => (
            <div key={metric.label}>
              <small>{metric.label}</small>
              <b className={metric.alert ? 'pv-alert' : undefined}>
                {metric.value}
                {metric.suffix && <em> {metric.suffix}</em>}
              </b>
            </div>
          ))}
        </div>
        <div className="pv-findings">
          <div className="pv-list">
            <small>{PROVVEX_DEMO.target}</small>
            {PROVVEX_DEMO.findings.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                {String(index + 1).padStart(2, '0')} &nbsp; {item.label}
              </button>
            ))}
          </div>
          <div className="pv-detail" aria-live="polite">
            <small>{finding.ref}</small>
            <h3>{finding.issue}</h3>
            <p>{finding.description}</p>
            <strong>{finding.replays}</strong>
          </div>
        </div>
      </div>
      <p className="pv-hint">Select a finding to inspect the evidence. This example uses fictional data.</p>
    </>
  );
}
