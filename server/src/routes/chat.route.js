import { Router } from "express";
import { generateRagResponse } from "../services/rag.service.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { question } = req.body;

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        message: "A valid question is required",
      });
    }

    const result = await generateRagResponse(question);

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
