import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { openApiSpec } from "./openapi/spec.js";
import { explainRouter } from "./routes/explain.routes.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));
app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        fontSrc: ["'self'"],
      },
    },
  })
);

app.get("/api-docs/openapi.json", (_req, res) => {
  res.json(openApiSpec);
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api", explainRouter);

app.listen(env.PORT, () => {
  const base = `http://localhost:${env.PORT}`;
  console.log(`Server listening on port ${env.PORT}`);
  console.log(`  API:    ${base}/api`);
  console.log(`  Docs:   ${base}/api-docs`);
});
