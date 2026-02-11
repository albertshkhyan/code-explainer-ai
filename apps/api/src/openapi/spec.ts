/**
 * OpenAPI 3.0 spec – single source of truth for API documentation.
 * Served at /api-docs and /api-docs/openapi.json.
 */
export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Code Explainer API",
    version: "1.0.0",
    description: "API for explaining code with configurable level and focus.",
  },
  servers: [{ url: "/", description: "Current host" }],
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        description: "Returns service health status.",
        operationId: "getHealth",
        tags: ["Health"],
        responses: {
          "200": {
            description: "Service is healthy",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/HealthResponse" },
              },
            },
          },
        },
      },
    },
    "/api/explain": {
      post: {
        summary: "Explain code",
        description:
          "Sends code to the explainer and returns summary, steps, complexity, pitfalls, improvements, and questions.",
        operationId: "explainCode",
        tags: ["Explain"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ExplainRequest" },
            },
          },
        },
        responses: {
          "200": {
            description: "Explanation result",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ExplainResponse" },
              },
            },
          },
          "400": {
            description: "Invalid request body",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "500": {
            description: "Server or explainer error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      HealthResponse: {
        type: "object",
        required: ["ok"],
        properties: {
          ok: { type: "boolean", example: true },
        },
      },
      ExplainRequest: {
        type: "object",
        required: ["code", "level"],
        properties: {
          code: {
            type: "string",
            description: "Source code to explain",
            minLength: 1,
          },
          language: {
            type: "string",
            enum: [
              "auto",
              "javascript",
              "typescript",
              "python",
              "java",
              "go",
              "rust",
              "cpp",
            ],
            description: "Optional language hint",
          },
          level: {
            type: "string",
            enum: ["junior", "mid", "senior"],
            description: "Audience experience level",
          },
          focus: {
            type: "string",
            enum: ["general", "bugs", "performance", "security"],
            description: "Optional focus area",
          },
        },
      },
      ExplainContext: {
        type: "object",
        required: ["language", "level", "focus"],
        properties: {
          language: {
            type: "string",
            enum: [
              "auto",
              "javascript",
              "typescript",
              "python",
              "java",
              "go",
              "rust",
              "cpp",
            ],
          },
          level: { type: "string", enum: ["junior", "mid", "senior"] },
          focus: {
            type: "string",
            enum: ["general", "bugs", "performance", "security"],
          },
        },
      },
      Complexity: {
        type: "object",
        required: ["time", "space", "notes"],
        properties: {
          time: { type: "string", description: "Time complexity (e.g. O(n))" },
          space: { type: "string", description: "Space complexity (e.g. O(1))" },
          notes: { type: "string", description: "Additional notes" },
        },
      },
      Explanation: {
        type: "object",
        required: [
          "summary",
          "steps",
          "complexity",
          "pitfalls",
          "improvements",
          "questions",
        ],
        properties: {
          summary: { type: "string", description: "Brief summary of the code" },
          steps: {
            type: "array",
            items: { type: "string" },
            description: "Step-by-step explanation",
          },
          complexity: { $ref: "#/components/schemas/Complexity" },
          pitfalls: {
            type: "array",
            items: { type: "string" },
            description: "Potential pitfalls",
          },
          improvements: {
            type: "array",
            items: { type: "string" },
            description: "Suggested improvements",
          },
          questions: {
            type: "array",
            items: { type: "string" },
            description: "Questions to consider",
          },
        },
      },
      ExplainResponse: {
        type: "object",
        required: ["status", "context", "explanation"],
        properties: {
          status: { type: "string", enum: ["success"] },
          context: { $ref: "#/components/schemas/ExplainContext" },
          explanation: { $ref: "#/components/schemas/Explanation" },
        },
      },
      ErrorResponse: {
        type: "object",
        required: ["status", "error"],
        properties: {
          status: { type: "string", enum: ["error"] },
          error: {
            type: "object",
            required: ["code", "message"],
            properties: {
              code: {
                type: "string",
                description: "Error code (e.g. VALIDATION_ERROR, EXPLAIN_ERROR)",
              },
              message: { type: "string", description: "Error message" },
            },
          },
        },
      },
    },
  },
} as const;
