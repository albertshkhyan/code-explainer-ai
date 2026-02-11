export type ExplainStatus = 'idle' | 'processing' | 'success' | 'error';

export type ExplainContext = {
  readonly language:
    | 'auto'
    | 'javascript'
    | 'typescript'
    | 'python'
    | 'java'
    | 'go'
    | 'rust'
    | 'cpp';
  readonly level: 'junior' | 'mid' | 'senior';
  readonly focus: 'general' | 'performance' | 'bugs' | 'security';
};

export type ExplainComplexity = {
  readonly time: string;
  readonly space: string;
  readonly notes: string;
};

export type ExplainExplanation = {
  readonly summary: string;
  readonly steps: readonly string[];
  readonly complexity: ExplainComplexity;
  readonly pitfalls: readonly string[];
  readonly improvements: readonly string[];
  readonly questions: readonly string[];
};

export type ExplainErrorCode =
  | 'NETWORK_ERROR'
  | 'VALIDATION_ERROR'
  | 'EXPLAIN_ERROR';

export type ExplainError = {
  readonly code: ExplainErrorCode;
  readonly message: string;
};

export type ExplainState = {
  readonly status: ExplainStatus;
  readonly context: ExplainContext;
  readonly error: ExplainError | null;
  readonly explanation: ExplainExplanation | null;
};

/** API success response (backend contract) */
export type ExplainSuccessResponse = {
  readonly status: 'success';
  readonly context: ExplainContext;
  readonly explanation: ExplainExplanation;
};

/** API error response (backend contract) */
export type ExplainErrorResponse = {
  readonly status: 'error';
  readonly error: {
    readonly code: string;
    readonly message: string;
  };
  readonly context?: ExplainContext;
};
