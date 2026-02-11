# Frontend API integration

## Base URL

The app calls the Code Explainer API using a configurable base URL:

- **Source:** `src/config/api.ts`
- **Env:** `VITE_API_BASE_URL` (optional). If unset, defaults to `http://localhost:3001`.
- **Usage:** Import `API_BASE_URL` or `EXPLAIN_ENDPOINT`; do not hardcode the host.

```ts
import { API_BASE_URL, EXPLAIN_ENDPOINT } from '../config/api';
// EXPLAIN_ENDPOINT = `${API_BASE_URL}/api/explain`
```

---

## Endpoints

### 1. Health check

**Purpose:** Check if the API is up.

| Method | Path        | Description        |
|--------|-------------|--------------------|
| `GET`  | `/health`   | Returns health status |

**Full URL:** `GET ${API_BASE_URL}/health`

**Response (200):**

```json
{ "ok": true }
```

**Frontend use:** Optional (e.g. "Backend status" or preflight before calling explain).

---

### 2. Explain code

**Purpose:** Send code and get an explanation (summary, steps, complexity, pitfalls, improvements, questions).

| Method | Path          | Description     |
|--------|---------------|-----------------|
| `POST` | `/api/explain` | Explain code   |

**Full URL:** `POST ${API_BASE_URL}/api/explain`  
(or use `EXPLAIN_ENDPOINT` from `src/config/api.ts`)

**Request**

- **Headers:** `Content-Type: application/json`
- **Body (JSON):**

| Field      | Type   | Required | Values / description |
|-----------|--------|----------|------------------------|
| `code`    | string | Yes      | Source code to explain (min length 1). |
| `level`   | string | Yes      | `"junior"` \| `"mid"` \| `"senior"` |
| `language`| string | No       | `"auto"` \| `"javascript"` \| `"typescript"` \| `"python"` \| `"java"` \| `"go"` \| `"rust"` \| `"cpp"`. Default `"auto"`. |
| `focus`   | string | No       | `"general"` \| `"bugs"` \| `"performance"` \| `"security"`. Default `"general"`. |

**Example body:**

```json
{
  "code": "function sum(arr) { return arr.reduce((a, b) => a + b, 0); }",
  "language": "javascript",
  "level": "mid",
  "focus": "general"
}
```

**Success response (HTTP 200)**

```json
{
  "status": "success",
  "context": {
    "language": "javascript",
    "level": "mid",
    "focus": "general"
  },
  "explanation": {
    "summary": "Brief summary of the code.",
    "steps": ["Step 1.", "Step 2."],
    "complexity": {
      "time": "O(n)",
      "space": "O(1)",
      "notes": "Optional notes."
    },
    "pitfalls": ["Pitfall 1.", "Pitfall 2."],
    "improvements": ["Improvement 1.", "Improvement 2."],
    "questions": ["Question 1?", "Question 2?"]
  }
}
```

**Error response (HTTP 400 or 500)**

```json
{
  "status": "error",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "code is required; level: Invalid enum value."
  }
}
```

- **400:** Invalid body → `error.code`: `"VALIDATION_ERROR"`.
- **500:** Server/explainer failure → `error.code`: `"EXPLAIN_ERROR"`.

If the request never reaches the server (network failure), the frontend should treat it as an error and can use a client-side code such as `"NETWORK_ERROR"`.

---

## How to integrate (frontend)

1. **Env**
   - In `apps/web`, set `VITE_API_BASE_URL` if the API is not at `http://localhost:3001` (e.g. `VITE_API_BASE_URL=http://localhost:3001`).

2. **Types**
   - Use the types in `src/types/explain.ts`:  
     `ExplainState`, `ExplainSuccessResponse`, `ExplainErrorResponse`, `ExplainContext`, `ExplainExplanation`, `ExplainError`, etc.

3. **Calling the explain endpoint**
   - Use `fetch` to `POST` to `EXPLAIN_ENDPOINT` (or `${API_BASE_URL}/api/explain`) with:
     - `method: 'POST'`
     - `headers: { 'Content-Type': 'application/json' }`
     - `body: JSON.stringify({ code, language, level, focus })`
   - Parse `response.json()` and branch on:
     - `data.status === 'success'` → use `data.context` and `data.explanation`.
     - `data.status === 'error'` or `!response.ok` → use `data.error` (and optional `data.context`).
   - On `fetch` failure (no response), set a client-side error (e.g. `code: 'NETWORK_ERROR'`).

4. **UI state**
   - Map API responses into your existing `ExplainState`:
     - **Success:** `status: 'success'`, `context: data.context`, `explanation: data.explanation`, `error: null`.
     - **API error:** `status: 'error'`, `error: { code, message }`, `explanation: null`.
     - **Network error:** `status: 'error'`, `error: { code: 'NETWORK_ERROR', message: '...' }`, `explanation: null`.
   - Use `status: 'processing'` while the request is in flight and `'idle'` before the first request.

5. **Interactive API docs**
   - When the API is running, open `${API_BASE_URL}/api-docs` in the browser for the full OpenAPI UI and `GET ${API_BASE_URL}/api-docs/openapi.json` for the raw spec.

---

## Summary

| Endpoint           | Method | Purpose              | Frontend usage                    |
|--------------------|--------|----------------------|-----------------------------------|
| `/health`          | GET    | Health check         | Optional status / preflight       |
| `/api/explain`      | POST   | Explain code         | Main flow: send code, show result |

All requests go to `API_BASE_URL` (from `VITE_API_BASE_URL` or default `http://localhost:3001`). Use `src/config/api.ts` and `src/types/explain.ts` for URLs and types.
