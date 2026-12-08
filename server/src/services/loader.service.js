import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";

export const loadDocument = async (filePath, mimeType) => {
  if (mimeType === "application/pdf") {
    const buffer = await readFile(filePath);

    const parser = new PDFParse({
      data: buffer,
    });

    try {
      const result = await parser.getText();

      return result.text;
    } finally {
      await parser.destroy();
    }
  }

  if (mimeType === "text/plain") {
    const text = await readFile(filePath, "utf-8");

    return text;
  }

  throw new Error("Unsupported document format");
};
