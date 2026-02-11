import { isAxiosError } from 'axios';
import { api } from './client';
import { API_EXPLAIN_PATH } from '../config/api';
import type {
  ExplainContext,
  ExplainErrorCode,
  ExplainSuccessResponse,
  ExplainErrorResponse,
} from '../types/explain';

const ERROR_MESSAGE_NETWORK = 'Network request failed';
const ERROR_MESSAGE_REQUEST_FAILED = 'Request failed';
const ERROR_MESSAGE_UNEXPECTED = 'Unexpected error';

export type ExplainRequest = {
  readonly code: string;
  readonly language: string;
  readonly level: string;
  readonly focus: string;
};

/** Thrown on API or network failure; used by useExplain to build error state. */
export type ExplainMutationError = {
  readonly code: ExplainErrorCode;
  readonly message: string;
  readonly context?: ExplainContext;
};

function requestContext(request: ExplainRequest): ExplainContext {
  return {
    language: request.language as ExplainContext['language'],
    level: request.level as ExplainContext['level'],
    focus: request.focus as ExplainContext['focus'],
  };
}

function toMutationError(
  message: string,
  code: ExplainErrorCode,
  context?: ExplainContext,
): ExplainMutationError {
  return { code, message, context };
}

/**
 * Calls POST /api/explain. Returns success payload or throws ExplainMutationError.
 */
export async function explainCode(
  request: ExplainRequest,
): Promise<ExplainSuccessResponse> {
  try {
    const { data } = await api.post<ExplainSuccessResponse | ExplainErrorResponse>(
      API_EXPLAIN_PATH,
      request,
    );

    if (data.status === 'error') {
      const apiErr = data.error;
      throw toMutationError(
        apiErr?.message ?? ERROR_MESSAGE_UNEXPECTED,
        (apiErr?.code as ExplainErrorCode) ?? 'EXPLAIN_ERROR',
        data.context ?? requestContext(request),
      );
    }

    return data;
  } catch (err) {
    if (isExplainMutationError(err)) throw err;

    if (isAxiosError(err)) {
      if (err.response?.data != null && isErrorResponse(err.response.data)) {
        const body = err.response.data;
        throw toMutationError(
          body.error?.message ?? ERROR_MESSAGE_REQUEST_FAILED,
          (body.error?.code as ExplainErrorCode) ?? 'EXPLAIN_ERROR',
          body.context ?? requestContext(request),
        );
      }
      const isNetworkError = err.response == null;
      throw toMutationError(
        isNetworkError ? ERROR_MESSAGE_NETWORK : ERROR_MESSAGE_REQUEST_FAILED,
        isNetworkError ? 'NETWORK_ERROR' : 'EXPLAIN_ERROR',
        requestContext(request),
      );
    }

    throw toMutationError(
      ERROR_MESSAGE_NETWORK,
      'NETWORK_ERROR',
      requestContext(request),
    );
  }
}

function isErrorResponse(
  data: unknown,
): data is ExplainErrorResponse {
  return (
    typeof data === 'object' &&
    data != null &&
    'status' in data &&
    (data as { status: string }).status === 'error'
  );
}

function isExplainMutationError(
  err: unknown,
): err is ExplainMutationError {
  return (
    typeof err === 'object' &&
    err != null &&
    'code' in err &&
    'message' in err
  );
}
