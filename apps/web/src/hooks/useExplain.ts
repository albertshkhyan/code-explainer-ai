import { useMutation } from '@tanstack/react-query';
import { useMemo, useCallback } from 'react';
import { explainCode } from '../api/explain';
import type {
  ExplainContext,
  ExplainState,
  ExplainError,
} from '../types/explain';
import type { ExplainMutationError } from '../api/explain';

type UseExplainParams = {
  /** Used as context when no response/error context is available (e.g. idle or network error). */
  fallbackContext: ExplainContext;
};

type UseExplainResult = {
  explainState: ExplainState;
  explain: (request: {
    code: string;
    language: string;
    level: string;
    focus: string;
  }) => void;
};

function normalizeError(err: ExplainMutationError | null): ExplainError | null {
  if (err == null) return null;
  return { code: err.code, message: err.message };
}

export function useExplain({
  fallbackContext,
}: UseExplainParams): UseExplainResult {
  const mutation = useMutation({
    mutationFn: explainCode,
  });

  const explainState: ExplainState = useMemo(() => {
    const { isPending, data, error } = mutation;
    const err = error as ExplainMutationError | null;

    if (isPending) {
      return {
        status: 'processing',
        context: fallbackContext,
        error: null,
        explanation: null,
      };
    }
    if (err != null) {
      return {
        status: 'error',
        context: err.context ?? fallbackContext,
        error: normalizeError(err),
        explanation: null,
      };
    }
    if (data != null) {
      return {
        status: 'success',
        context: data.context,
        error: null,
        explanation: data.explanation,
      };
    }
    return {
      status: 'idle',
      context: fallbackContext,
      error: null,
      explanation: null,
    };
  }, [
    mutation.isPending,
    mutation.data,
    mutation.error,
    fallbackContext,
  ]);

  const explain = useCallback(
    (request: {
      code: string;
      language: string;
      level: string;
      focus: string;
    }) => {
      mutation.mutate(request);
    },
    [mutation],
  );

  return { explainState, explain };
}
