import type { ReactElement } from 'react';
import { MIN_PANEL_HEIGHT_PX } from '../../constants/ui';

export function ResultEmpty(): ReactElement {
  return (
    <div
      className="flex h-full flex-col items-center justify-center rounded-md border border-white/10 bg-black/20 px-6 py-10 text-center text-sm text-slate-300"
      style={{ minHeight: MIN_PANEL_HEIGHT_PX }}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      </div>
      <h3 className="mb-1 text-sm font-semibold text-slate-100">
        No explanation yet
      </h3>
      <p className="max-w-xs text-xs text-slate-400">
        Paste your code in the editor and click
        {' '}
        <span className="font-semibold text-slate-200">“Explain Code”</span>
        {' '}
        to get started.
      </p>
    </div>
  );
}

