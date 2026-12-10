export const splitIntoChunks = (text, chunkSize = 1000, overlap = 200) => {
  if (!text || typeof text !== "string") {
    throw new Error("Valid text is required");
  }

  if (
    !Number.isInteger(chunkSize) ||
    !Number.isInteger(overlap) ||
    chunkSize <= 0 ||
    overlap < 0 ||
    overlap >= chunkSize
  ) {
    throw new Error("Invalid chunk size or overlap");
  }

  // Step 1: Extract sentences with their original positions

  const sentences = [];

  // Replace single line breaks with spaces.
  // Preserve blank lines between paragraphs.
  const normalizedText = text.replace(/(?<!\n)\n(?!\n)/g, " ");

  const segmenter = new Intl.Segmenter("en", {
    granularity: "sentence",
  });

  for (const segment of segmenter.segment(normalizedText)) {
    const content = segment.segment.trim();

    if (!content) continue;

    const leadingSpaces =
      segment.segment.length - segment.segment.trimStart().length;

    const start = segment.index + leadingSpaces;

    sentences.push({
      content,
      start,
      end: start + content.length,
    });
  }

  // Step 2: Group sentences into chunks
  const chunks = [];
  let currentChunk = [];

  const getChunkLength = (items) => {
    if (items.length === 0) return 0;

    return items[items.length - 1].end - items[0].start;
  };

  const saveChunk = (items) => {
    if (items.length === 0) return;

    const first = items[0];
    const last = items[items.length - 1];

    chunks.push({
      content: normalizedText.slice(first.start, last.end).trim(),
      start: first.start,
      end: last.end,
    });
  };

  for (const sentence of sentences) {
    const candidate = [...currentChunk, sentence];

    if (currentChunk.length > 0 && getChunkLength(candidate) > chunkSize) {
      saveChunk(currentChunk);

      // Step 3: Preserve only overlap that fits the limit
      let overlapSentences = [];

      for (let i = currentChunk.length - 1; i >= 0; i--) {
        const candidateOverlap = [currentChunk[i], ...overlapSentences];

        if (getChunkLength(candidateOverlap) > overlap) {
          break;
        }

        overlapSentences = candidateOverlap;
      }

      currentChunk = [...overlapSentences];
    }

    currentChunk.push(sentence);
  }

  // Step 4: Save the final chunk
  saveChunk(currentChunk);

  return chunks;
};
