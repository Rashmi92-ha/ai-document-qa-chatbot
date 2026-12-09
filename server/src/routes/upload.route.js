import { Router } from "express";
import multer from "multer";
import path from "node:path";
import { unlink } from "node:fs/promises";
import { loadDocument } from "../services/loader.service.js";
import { splitIntoChunks } from "../services/chunker.service.js";

const router = Router();

// Configure file storage
const storage = multer.diskStorage({
  destination: "uploads/",

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(
      Math.random() * 1e9,
    )}${path.extname(file.originalname).toLowerCase()}`;

    cb(null, uniqueName);
  },
});

// Configure Multer
const upload = multer({
  storage,

  limits: {
    fileSize: 10 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const isPdf = extension === ".pdf" && file.mimetype === "application/pdf";

    const isTxt = extension === ".txt" && file.mimetype === "text/plain";

    if (isPdf || isTxt) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and TXT files are allowed"));
    }
  },
});

// POST /api/upload
router.post("/", upload.single("document"), async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      message: "Please upload a document",
    });
  }

  try {
    const extractedText = await loadDocument(req.file.path, req.file.mimetype);

    if (!extractedText.trim()) {
      return res.status(422).json({
        message: "No readable text found in the document",
      });
    }

    // Split extracted text into chunks
    const chunks = splitIntoChunks(extractedText);

    return res.status(200).json({
      message: "Document uploaded and processed successfully",
      fileName: req.file.originalname,
      characters: extractedText.length,
      totalChunks: chunks.length,
      chunks,
    });
  } catch (error) {
    next(error);
  } finally {
    try {
      await unlink(req.file.path);
    } catch (cleanupError) {
      console.error("File cleanup failed:", cleanupError);
    }
  }
});

export default router;
