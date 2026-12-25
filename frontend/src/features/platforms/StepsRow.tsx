import type { PlatformStep } from '@/features/platforms/types';

/** Four steps in a row (one column on small screens); the last one is highlighted. */
export function StepsRow({ steps }: { steps: PlatformStep[] }) {
  return (
    <div className="steps h">
      {steps.map((step, index) => (
        <div key={step.title} className={index === steps.length - 1 ? 'step end' : 'step'}>
          <p className="when">{step.when}</p>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      ))}
    </div>
  );
}
