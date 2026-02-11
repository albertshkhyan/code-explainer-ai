export const DEFAULT_API_PORT = 3001;

export const API_EXPLAIN_PATH = '/api/explain';

const envBase = import.meta.env.VITE_API_BASE_URL;
export const API_BASE_URL =
  typeof envBase === 'string' && envBase.length > 0
    ? envBase.replace(/\/$/, '')
    : `http://localhost:${DEFAULT_API_PORT}`;

export const EXPLAIN_ENDPOINT = `${API_BASE_URL}${API_EXPLAIN_PATH}`;
