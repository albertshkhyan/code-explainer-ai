import type { ReactElement } from 'react';
import { ResultCard } from './ResultCard';

type ResultQuestionsProps = {
  readonly questions: readonly string[];
};

export function ResultQuestions({
  questions,
}: ResultQuestionsProps): ReactElement {
  return (
    <ResultCard title="Questions">
      <ul className="space-y-1 text-sm text-slate-200">
        {questions.map((question) => (
          <li key={question}>
            <span className="font-semibold text-slate-300">Q:</span>{' '}
            <span>{question}</span>
          </li>
        ))}
      </ul>
    </ResultCard>
  );
}

