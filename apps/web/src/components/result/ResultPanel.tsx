import type { ReactElement } from 'react';
import { ResultEmpty } from './ResultEmpty';
import { ResultError } from './ResultError';
import { ResultSummary } from './ResultSummary';
import { ResultSteps } from './ResultSteps';
import { ResultCard } from './ResultCard';
import { ResultBulletedList } from './ResultBulletedList';
import { ResultQuestions } from './ResultQuestions';
import { MIN_PANEL_HEIGHT_PX } from '../../constants/ui';
import type { ExplainState } from '../../types/explain';

const PANEL_BASE_CLASS =
  'flex h-full flex-col rounded-md border border-white/10 bg-black/20 text-sm text-slate-200';

type ResultPanelProps = {
  readonly explainState: ExplainState;
};

export function ResultPanel({ explainState }: ResultPanelProps): ReactElement {
  const { status, error, explanation } = explainState;

  if (status === 'idle') {
    return <ResultEmpty />;
  }

  if (status === 'processing') {
    return (
      <div
        className={`${PANEL_BASE_CLASS} items-center justify-center px-6 py-10 text-center text-slate-300`}
        style={{ minHeight: MIN_PANEL_HEIGHT_PX }}
      >
        <span className="text-slate-400">Explaining…</span>
      </div>
    );
  }

  if (status === 'error' && error !== null) {
    return (
      <div className="flex flex-col gap-4">
        <ResultError title="Error" message={error.message} />
      </div>
    );
  }

  if (status === 'success' && explanation !== null) {
    const { complexity } = explanation;
    return (
      <div
        className={`${PANEL_BASE_CLASS} gap-4 p-4 leading-relaxed`}
        style={{ minHeight: MIN_PANEL_HEIGHT_PX }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <ResultSummary text={explanation.summary} />
          <ResultSteps steps={explanation.steps} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ResultCard title="Complexity">
            <p>
              Time: {complexity.time}. Space: {complexity.space}.{' '}
              {complexity.notes}
            </p>
          </ResultCard>
          <ResultCard title="Pitfalls">
            <ResultBulletedList items={explanation.pitfalls} />
          </ResultCard>
          <ResultCard title="Improvements">
            <ResultBulletedList items={explanation.improvements} />
          </ResultCard>
          <ResultQuestions questions={explanation.questions} />
        </div>
      </div>
    );
  }

  return <ResultEmpty />;
}
