export const DEFAULT_LANGUAGE = 'auto';

export const DEFAULT_LEVEL = 'mid';

export const DEFAULT_FOCUS = 'general';

export const INITIAL_CODE_SNIPPET = [
  'function fetchData(url: string): Promise<unknown> {',
  '  return fetch(url).then((response) => response.json());',
  '}',
].join('\n');
