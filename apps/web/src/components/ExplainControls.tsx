import type { ReactElement } from 'react';
import { Select } from './Select';

const LANGUAGE_OPTIONS = [
  { value: 'auto', label: 'Auto-detect' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'cpp', label: 'C++' },
] as const;

const LEVEL_OPTIONS = [
  { value: 'junior', label: 'Junior' },
  { value: 'mid', label: 'Mid' },
  { value: 'senior', label: 'Senior' },
] as const;

const FOCUS_OPTIONS = [
  { value: 'general', label: 'General' },
  { value: 'performance', label: 'Performance' },
  { value: 'bugs', label: 'Bugs' },
  { value: 'security', label: 'Security' },
] as const;

export type ExplainOptions = {
  readonly language: string;
  readonly level: string;
  readonly focus: string;
};

type ExplainControlsProps = {
  readonly language: string;
  readonly level: string;
  readonly focus: string;
  readonly isProcessing?: boolean;
  readonly onLanguageChange: (value: string) => void;
  readonly onLevelChange: (value: string) => void;
  readonly onFocusChange: (value: string) => void;
  readonly onExplain: () => void;
};

export function ExplainControls({
  language,
  level,
  focus,
  isProcessing = false,
  onLanguageChange,
  onLevelChange,
  onFocusChange,
  onExplain,
}: ExplainControlsProps): ReactElement {
  return (
    <div className="flex flex-col gap-4 rounded-md border border-white/10 bg-black/30 p-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Select
          label="Language"
          options={LANGUAGE_OPTIONS}
          value={language}
          onChange={onLanguageChange}
        />
        <Select
          label="Level"
          options={LEVEL_OPTIONS}
          value={level}
          onChange={onLevelChange}
        />
        <Select
          label="Focus"
          options={FOCUS_OPTIONS}
          value={focus}
          onChange={onFocusChange}
        />
      </div>
      <button
        type="button"
        onClick={onExplain}
        disabled={isProcessing}
        className="w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0F1115] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-blue-600"
      >
        {isProcessing ? 'Explaining…' : 'Explain Code'}
      </button>
    </div>
  );
}
