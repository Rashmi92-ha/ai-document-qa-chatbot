
import { generateEmbedding } from "./src/services/embedder.service.js";

const text = "Employees are eligible for 20 days of annual leave.";

try {
  console.log("Generating embedding...");

  const embedding = await generateEmbedding(text);

  console.log("Embedding generated successfully!");
  console.log("Vector dimensions:", embedding.length);
  console.log("First 10 values:", embedding.slice(0, 10));

} catch (error) {
  console.error("Embedding generation failed:", error);
}
