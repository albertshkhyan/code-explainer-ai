import type { ReactElement } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ExplainLayout } from '../components/ExplainLayout';
import { checkHealth } from '../api/health';

export function HealthPage(): ReactElement {
  const [loading, setLoading] = useState(false);

  async function handleTestApi(): Promise<void> {
    setLoading(true);
    try {
      const result = await checkHealth();
      if (result.ok) {
        toast.success('API is healthy');
      } else {
        toast.error('API returned unexpected response');
      }
    } catch {
      toast.error('API health check failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ExplainLayout>
      <div className="flex flex-col gap-6">
        <div className="rounded-md border border-white/10 bg-white/5 p-6">
          <h2 className="mb-2 text-lg font-medium text-slate-200">Health check</h2>
          <p className="mb-4 text-sm text-slate-400">
            Test the backend API connection. A toaster will show success or
            failure.
          </p>
          <button
            type="button"
            onClick={handleTestApi}
            disabled={loading}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0F1115]"
          >
            {loading ? 'Checking…' : 'Test API'}
          </button>
        </div>
        <Link
          to="/"
          className="text-sm text-slate-400 underline hover:text-slate-300"
        >
          ← Back to Explain
        </Link>
      </div>
    </ExplainLayout>
  );
}
