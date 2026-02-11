import type { ReactElement } from 'react';

type PanelProps = {
  readonly title: string;
  readonly badgeLabel: string;
  readonly badgeTone?: 'neutral' | 'accent';
  readonly children: ReactElement;
  readonly className?: string;
};

export function Panel({
  title,
  badgeLabel,
  badgeTone = 'neutral',
  children,
  className,
}: PanelProps): ReactElement {
  const badgeClasses =
    badgeTone === 'accent'
      ? 'bg-emerald-500/10 text-emerald-300'
      : 'bg-white/10 text-slate-300';

  return (
    <section
      className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 ${className ?? ''}`}
    >
      <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-slate-200">{title}</h2>
        <span
          className={`rounded-full px-2 py-0.5 text-xs ${badgeClasses}`}
        >
          {badgeLabel}
        </span>
      </div>
      {children}
    </section>
  );
}

