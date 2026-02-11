import { api } from './client';

export type HealthResponse = {
  readonly ok: boolean;
};

export async function checkHealth(): Promise<HealthResponse> {
  const { data } = await api.get<HealthResponse>('/health');
  return data;
}
