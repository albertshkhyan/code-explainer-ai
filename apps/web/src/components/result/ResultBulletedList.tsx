import type { ReactElement } from 'react';

type ResultBulletedListProps = {
  readonly items: readonly string[];
};

export function ResultBulletedList({
  items,
}: ResultBulletedListProps): ReactElement {
  return (
    <ul className="space-y-1 text-sm text-slate-200">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
          <span className="flex-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

