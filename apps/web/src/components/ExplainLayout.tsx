import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type ExplainLayoutProps = {
  readonly children: ReactElement;
};

export function ExplainLayout({ children }: ExplainLayoutProps): ReactElement {
  return (
    <div className="min-h-screen bg-[#0F1115] text-slate-100">
      <header className="border-b border-white/10 px-8 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-lg font-semibold tracking-tight text-slate-100 hover:text-white"
            >
              Code Explainer
            </Link>
            <Link
              to="/health"
              className="text-sm text-slate-400 hover:text-slate-300"
            >
              Health
            </Link>
          </div>
          <span className="text-xs text-slate-400">
            Explain complex code into clear language
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-1 flex-col px-8 py-6">
        {children}
      </main>
    </div>
  );
}

