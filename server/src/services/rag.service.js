import { retrieveRelevantChunks } from "./retrieval.service.js";
import { generateAnswer } from "./llm.service.js";
import { generateMockAnswer } from "./mock-llm.service.js";

const LLM_PROVIDER = process.env.LLM_PROVIDER || "mock";

export const generateRagResponse = async (question) => {
  // Step 1: Retrieve relevant document chunks
  const chunks = await retrieveRelevantChunks(question, 3);

  // Step 2: Handle empty retrieval results
  if (chunks.length === 0) {
    return {
      answer: "I couldn't find relevant information in the uploaded documents.",
      sources: [],
    };
  }

  // Step 3: Build context
  const context = chunks.map((chunk) => chunk.content).join("\n\n");

  // Step 4: Select LLM provider
  let answer;

  if (LLM_PROVIDER === "openai") {
    answer = await generateAnswer(question, context);
  } else if (LLM_PROVIDER === "mock") {
    answer = await generateMockAnswer(question, context);
  } else {
    throw new Error(`Unsupported LLM provider: ${LLM_PROVIDER}`);
  }

  // Step 5: Return answer and sources
  return {
    answer,
    sources: chunks.map((chunk) => ({
      fileName: chunk.fileName,
      chunkIndex: chunk.chunkIndex,
      score: chunk.score,
    })),
  };
};
