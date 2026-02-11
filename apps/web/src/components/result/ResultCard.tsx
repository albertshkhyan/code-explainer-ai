import type { ReactElement } from 'react';

type ResultCardProps = {
  readonly title: string;
  readonly children: ReactElement;
};

export function ResultCard({ title, children }: ResultCardProps): ReactElement {
  return (
    <section className="flex flex-col rounded-md border border-white/10 bg-black/30 p-4 text-sm text-slate-200">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h3>
      {children}
    </section>
  );
}

