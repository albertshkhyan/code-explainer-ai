import { config } from "dotenv";
import { z, type ZodIssue } from "zod";

config();

const envSchema = z.object({
  OPENAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
  PORT: z.coerce.number().int().positive("PORT must be a positive integer"),
});

const parseResult = envSchema.safeParse(process.env);

if (!parseResult.success) {
  const message = parseResult.error.issues
    .map((issue: ZodIssue) =>
      `${issue.path.join(".")}: ${issue.message}`
    )
    .join("; ");
  throw new Error(`Environment validation failed: ${message}`);
}

export const env = parseResult.data;
