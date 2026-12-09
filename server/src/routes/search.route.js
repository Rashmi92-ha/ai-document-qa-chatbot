import { Router } from "express";
import { retrieveRelevantChunks } from "../services/retrieval.service.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { query, limit = 3 } = req.body;

    if (typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        message: "A valid search query is required",
      });
    }

    if (!Number.isInteger(limit) || limit <= 0) {
      return res.status(400).json({
        message: "Limit must be a positive integer",
      });
    }

    const results = await retrieveRelevantChunks(query, limit);

    return res.status(200).json({
      message: "Search completed successfully",
      query,
      totalResults: results.length,
      results,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
