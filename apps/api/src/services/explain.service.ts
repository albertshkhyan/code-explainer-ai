import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env.js";

const MAX_CODE_LENGTH = 12_000;

const COMPLEXITY_SCHEMA = z.object({
  time: z.string(),
  space: z.string(),
  notes: z.string(),
});

const EXPLAIN_RESPONSE_SCHEMA = z.object({
  summary: z.string(),
  steps: z.array(z.string()),
  complexity: COMPLEXITY_SCHEMA,
  pitfalls: z.array(z.string()),
  improvements: z.array(z.string()),
  questions: z.array(z.string()),
});

export type ExplainCodeParams = {
  code: string;
  language?: string;
  level?: string;
  focus?: string;
};

export type ExplainCodeResult = z.infer<typeof EXPLAIN_RESPONSE_SCHEMA>;

const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });

const COMPLEXITY_JSON_DESC =
  'complexity (object with keys: time (e.g. "O(n)"), space (e.g. "O(1)"), notes (string))';

export async function explainCode(
  params: ExplainCodeParams
): Promise<ExplainCodeResult> {
  const { code, language, level, focus } = params;
  const trimmedCode = code.slice(0, MAX_CODE_LENGTH);

  const levelPart = level ? ` Explain for level: ${level}.` : "";
  const focusPart = focus ? ` Focus on: ${focus}.` : "";
  const langPart = language && language !== "auto" ? ` Language context: ${language}.` : "";
  const systemPrompt = `You explain code. Return ONLY valid JSON with exactly these keys (no markdown, no code fence): summary (string), steps (array of strings), ${COMPLEXITY_JSON_DESC}, pitfalls (array of strings), improvements (array of strings), questions (array of strings).${levelPart}${focusPart}${langPart}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: trimmedCode },
    ],
    response_format: { type: "json_object" },
  });

  const rawContent = response.choices[0]?.message?.content;
  if (rawContent == null || rawContent === "") {
    throw new Error("Explain response: empty content from model");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawContent) as unknown;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Invalid JSON from model";
    throw new Error(`Explain response: JSON parse failed - ${message}`);
  }

  const parseResult = EXPLAIN_RESPONSE_SCHEMA.safeParse(parsed);
  if (!parseResult.success) {
    const details = parseResult.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Explain response: invalid shape - ${details}`);
  }

  return parseResult.data;
}
