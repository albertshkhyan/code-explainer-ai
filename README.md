# code-explainer-ai

AI-powered code explainer: paste code, get explanations in a side panel or inline in the editor.

## Overview

Monorepo with a **web app** (React + Vite) and **API** (Express + OpenAI). Users submit code and receive structured explanations (summary, steps, Q&A, bullet points).

## Features

- **Explain in panel** — Paste code, run explain, view result in a dedicated result panel.
- **Explain in place** — In-editor explanations (inline or adjacent to the code).

## Demo

<p align="center">
  <img src="assets/demo/code-explainer-ai-demo.gif" alt="Code Explainer AI — paste code and get explanations" width="800" />
</p>
<p align="center"><strong>Paste code, click Explain, view structured results in the panel.</strong></p>

| In progress | Result |
|-------------|--------|
| <img src="assets/demo/code-explainer-ai-in-progrss-view.jpg" alt="Explain in progress" width="400" /> | <img src="assets/demo/code-explainer-ai-output-view.jpg" alt="Explanation result view" width="400" /> |

## Tech stack

| Layer   | Stack |
|--------|--------|
| Web     | React 19, Vite 7, TypeScript, Tailwind CSS, Monaco Editor, TanStack Query |
| API     | Express, TypeScript, OpenAI API, Zod, Swagger UI |
| Monorepo| pnpm workspaces |

## Prerequisites

- **Node.js** 18+
- **pnpm** — install globally:
  ```bash
  npm install -g pnpm
  ```
  If you get `EEXIST` (e.g. after a failed Corepack setup), remove the existing binary then install:
  ```bash
  rm -f $(dirname $(which node))/pnpm $(dirname $(which node))/pnpx
  npm install -g pnpm
  ```

## Quick start

```bash
pnpm install
pnpm dev
```

- **Web:** http://localhost:5173 (or Vite’s default)
- **API:** http://localhost:3001 (see `apps/api/.env.example` for `PORT`)

## Scripts

| Script      | Description |
|------------|-------------|
| `pnpm dev` | Run all apps in dev mode |
| `pnpm build` | Build all apps |
| `pnpm lint` | Lint all apps |
| `pnpm typecheck` | Type-check all apps |

Run per app: `pnpm --filter web dev`, `pnpm --filter api dev`.

## Env setup

1. **API** — In `apps/api/` copy `.env.example` to `.env` and set:
   - `OPENAI_API_KEY` — Your OpenAI API key
   - `PORT` — Server port (default `3001`)

2. **Web** — In `apps/web/` copy `.env.example` to `.env` and set:
   - `VITE_API_BASE_URL` — API base URL (e.g. `http://localhost:3001`)

Do not commit `.env`; only `.env.example` is tracked.

## Folder structure

```
apps/
  api/          # Express API (explain endpoint, OpenAI)
  web/          # React SPA (editor, explain UI, result panel)
```

Repository: [code-explainer-ai](https://github.com/albertshkhyan/code-explainer-ai.git)
