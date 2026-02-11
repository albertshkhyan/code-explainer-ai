import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

type ExplainLayoutProps = {
  readonly children: ReactElement;
};

export function ExplainLayout({ children }: ExplainLayoutProps): ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[#0F1115] text-slate-100">
      <header className="shrink-0 border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-lg font-semibold tracking-tight text-slate-100 hover:text-white"
            >
              Code Explainer AI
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

      <main className="min-h-0 flex-1 flex flex-col px-4 py-4 md:px-6 md:py-6">
        {children}
      </main>
    </div>
  );
}

