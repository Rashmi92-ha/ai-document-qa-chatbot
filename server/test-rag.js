import "dotenv/config";

import { generateRagResponse } from "./src/services/rag.service.js";

try {
  const question = "Which frontend technologies are mentioned?";

  console.log("User question:", question);
  console.log("\nGenerating RAG response...\n");

  const result = await generateRagResponse(question);

  console.log("Generated answer:");
  console.log(result.answer);

  console.log("\nSource references:");
  console.log(JSON.stringify(result.sources, null, 2));
} catch (error) {
  console.error("RAG test failed:", error);
}
