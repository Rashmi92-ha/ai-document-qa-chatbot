import "dotenv/config";

import {
  qdrantClient,
  initializeCollection,
  storeDocumentChunks,
} from "./src/services/qdrant.service.js";

import { generateEmbeddings } from "./src/services/embedder.service.js";

const COLLECTION_NAME = process.env.QDRANT_COLLECTION;

const sampleTexts = [
  "Angular is a TypeScript-based frontend framework.",
  "Node.js allows JavaScript to run outside the browser.",
];

try {
  console.log("Initializing Qdrant collection...");

  await initializeCollection();

  console.log("Generating embeddings...");

  const embeddings = await generateEmbeddings(sampleTexts);

  const chunks = sampleTexts.map((content, index) => ({
    content,
    start: index * 100,
    end: index * 100 + content.length,
    embedding: embeddings[index],
  }));

  console.log("Storing document chunks...");

  const totalStored = await storeDocumentChunks("sample-document.txt", chunks);

  console.log("Total chunks stored:", totalStored);

  const result = await qdrantClient.scroll(COLLECTION_NAME, {
    limit: 10,
    with_payload: true,
    with_vector: false,
  });

  console.log("Stored records:");
  console.log(result.points);
} catch (error) {
  console.error("Storage test failed:", error);
}
