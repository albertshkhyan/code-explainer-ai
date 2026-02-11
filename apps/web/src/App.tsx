import type { ReactElement } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ExplainPage } from './pages/ExplainPage';
import { HealthPage } from './pages/HealthPage';

export default function App(): ReactElement {
  return (
    <>
      <Routes>
        <Route path="/" element={<ExplainPage />} />
        <Route path="/health" element={<HealthPage />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          className: '!bg-[#1a1d24] !text-slate-200 !border-white/10',
        }}
      />
    </>
  );
}
