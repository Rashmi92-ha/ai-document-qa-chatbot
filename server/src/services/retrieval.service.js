import { generateEmbedding } from "./embedder.service.js";
import { searchSimilarChunks } from "./qdrant.service.js";

const MIN_SIMILARITY_SCORE = 0.28;

export const retrieveRelevantChunks = async (query, limit = 3, fileName = null) => {
  if (typeof query !== "string" || !query.trim()) {
    throw new Error("A valid search query is required");
  }

  // Step 1: Convert the user's question into an embedding
  const queryEmbedding = await generateEmbedding(query.trim());

  // Step 2: Search Qdrant using the query embedding
  const results = await searchSimilarChunks(queryEmbedding, limit, fileName);

  // Step 3: Filter low-scoring results
  const relevantResults = results.filter(
    (point) => point.score >= MIN_SIMILARITY_SCORE,
  );

  // Step 3: Return relevant document information
  return relevantResults.map((point) => ({
    fileName: point.payload.fileName,
    chunkIndex: point.payload.chunkIndex,
    content: point.payload.content,
    score: point.score,
  }));
};
