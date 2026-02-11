import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import Terminal from 'vite-plugin-terminal';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    Terminal({
      console: 'terminal',
      output: ['terminal', 'console'],
    }),
  ],
});
