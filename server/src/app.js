// External imports
import express from "express";
import cors from "cors";

// Internal imports
import picturesRouter from "./routes/pictures.routes.js";

/**
 * Express application instance for the Art Talks API.
 * Configures global middleware and mounts feature routers.
 */
const app = express();

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────
app.use("/api/pictures", picturesRouter);

/**
 * Health check / root endpoint.
 */
app.get("/", (req, res) => {
  res.send("Art Talks API is running");
});

export default app;
