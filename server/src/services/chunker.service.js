export const splitIntoChunks = (text, chunkSize = 1000, overlap = 200) => {
  if (!text || typeof text !== "string") {
    throw new Error("Valid text is required");
  }

  if (chunkSize <= 0 || overlap < 0 || overlap >= chunkSize) {
    throw new Error("Invalid chunk size or overlap");
  }

  const chunks = [];

  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);

    const chunkText = text.slice(start, end).trim();

    if (chunkText) {
      chunks.push({
        content: chunkText,
        start,
        end,
      });
    }

    start += chunkSize - overlap;
  }

  return chunks;
};
