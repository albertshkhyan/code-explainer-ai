import type { ReactElement } from 'react';

type ResultSummaryProps = {
  readonly text: string;
};

export function ResultSummary({ text }: ResultSummaryProps): ReactElement {
  return (
    <section className="rounded-md border border-white/10 bg-black/30 p-4">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Summary
      </h3>
      <p className="text-sm text-slate-200">{text}</p>
    </section>
  );
}

