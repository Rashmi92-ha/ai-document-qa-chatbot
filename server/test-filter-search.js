import "dotenv/config";

import { retrieveRelevantChunks } from "./src/services/retrieval.service.js";

try {
  const query = "Which frontend technologies are mentioned?";

  const results = await retrieveRelevantChunks(
    query,
    3,
    "Apple_Senior_UI_Engineer_Cover_Letter.pdf",
  );

  console.log("Filtered search results:");
  console.log(JSON.stringify(results, null, 2));
} catch (error) {
  console.error("Filtered search failed:", error);
}
