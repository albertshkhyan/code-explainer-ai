import type { ReactElement } from 'react';

type ResultErrorProps = {
  readonly title: string;
  readonly message: string;
};

export function ResultError({ title, message }: ResultErrorProps): ReactElement {
  if (!message) {
    return <></>;
  }

  return (
    <div className="flex items-start gap-3 rounded-md border border-red-500/40 bg-red-900/40 px-4 py-3 text-sm text-red-50">
      <span className="mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold">
        !
      </span>
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-200">
          {title}
        </p>
        <p className="text-red-50/90">{message}</p>
      </div>
    </div>
  );
}

