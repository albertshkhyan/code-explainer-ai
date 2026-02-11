import { Router } from "express";
import { z } from "zod";
import { explainCode } from "../services/explain.service.js";

const LANGUAGES = [
  "auto",
  "javascript",
  "typescript",
  "python",
  "java",
  "go",
  "rust",
  "cpp",
] as const;
const LEVELS = ["junior", "mid", "senior"] as const;
const FOCUSES = ["general", "bugs", "performance", "security"] as const;

const explainBodySchema = z.object({
  code: z.string().min(1, "code is required"),
  language: z.enum(LANGUAGES).optional(),
  level: z.enum(LEVELS),
  focus: z.enum(FOCUSES).optional(),
});

const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  EXPLAIN_ERROR: "EXPLAIN_ERROR",
} as const;

export const explainRouter = Router();

explainRouter.post("/explain", async (req, res) => {
  const parseResult = explainBodySchema.safeParse(req.body);
  if (!parseResult.success) {
    const message = parseResult.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    res.status(400).json({
      status: "error",
      error: { code: ERROR_CODES.VALIDATION_ERROR, message },
    });
    return;
  }

  const body = parseResult.data;
  const context = {
    language: body.language ?? "auto",
    level: body.level,
    focus: body.focus ?? "general",
  };

  try {
    const explanation = await explainCode({
      code: body.code,
      language: body.language,
      level: body.level,
      focus: body.focus,
    });
    res.json({
      status: "success",
      context,
      explanation,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Explain failed";
    res.status(500).json({
      status: "error",
      error: { code: ERROR_CODES.EXPLAIN_ERROR, message },
    });
  }
});
