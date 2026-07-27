// External imports
import { Router } from "express";

// Internal imports
import pictures from "../data/pictures.js";

/**
 * Router handling all endpoints related to pictures.
 * Base path: /api/pictures
 */
const router = Router();

// ─── GET /api/pictures ────────────────────────────────────────
/**
 * Returns the full list of pictures.
 */
router.get("/", (req, res) => {
  res.json(pictures);
});

// ─── GET /api/pictures/:id ────────────────────────────────────
/**
 * Returns a single picture by its id.
 * Responds 404 if no picture matches.
 */
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const picture = pictures.find((p) => p.id === id);

  if (!picture) {
    return res.status(404).json({ message: "Picture not found" });
  }

  res.json(picture);
});

export default router;
