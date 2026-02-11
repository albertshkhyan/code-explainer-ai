import type { ReactElement } from 'react';

type ResultStepsProps = {
  readonly steps: readonly string[];
};

export function ResultSteps({ steps }: ResultStepsProps): ReactElement {
  return (
    <section className="rounded-md border border-white/10 bg-black/30 p-4">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Step-by-step explanation
      </h3>
      <ol className="space-y-1 text-sm text-slate-200">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-2">
            <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-white/5 text-xs text-slate-300">
              {index + 1}
            </span>
            <span className="flex-1">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

