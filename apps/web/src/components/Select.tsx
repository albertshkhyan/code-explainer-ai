import type { ReactElement } from 'react';
import { useRef, useState, useEffect } from 'react';

export type SelectOption = {
  readonly value: string;
  readonly label: string;
};

type SelectProps = {
  readonly label: string;
  readonly options: readonly SelectOption[];
  readonly value: string;
  readonly onChange: (value: string) => void;
};

export function Select({
  label,
  options,
  value,
  onChange,
}: SelectProps): ReactElement {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (
        containerRef.current != null &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? value;

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2.5 text-left text-sm text-slate-100 transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        <span className="truncate">{displayLabel}</span>
        <span
          className={`flex-none text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 4.5L6 7.5L9 4.5" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="absolute top-full z-10 mt-1 w-full rounded-md border border-white/10 bg-[#1a1d24] py-1 shadow-lg">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-sm transition-colors focus:outline-none ${
                option.value === value
                  ? 'bg-blue-500/20 text-blue-300'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
