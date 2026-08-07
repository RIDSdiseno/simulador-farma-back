import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

export const app = express();

app.use(
  cors({
    origin:
      process.env.FRONTEND_URL ??
      "http://localhost:5173",

    credentials: true,
  })
);

app.use(express.json());

app.get(
  "/api/health",
  (_req, res) => {
    res.json({
      ok: true,
      service: "simulador-back",
    });
  }
);

app.use(
  "/api/auth",
  authRoutes
);