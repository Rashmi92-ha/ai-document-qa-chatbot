import "dotenv/config";

import { initializeCollection } from "./src/services/qdrant.service.js";
import { retrieveRelevantChunks } from "./src/services/retrieval.service.js";

try {
  await initializeCollection();

  const query = "Which frontend technologies are mentioned?";

  console.log("Search query:", query);

  const results = await retrieveRelevantChunks(query, 3);

  console.log("\nRelevant document chunks:");

  console.log(JSON.stringify(results, null, 2));
} catch (error) {
  console.error("Search failed:", error);
}
