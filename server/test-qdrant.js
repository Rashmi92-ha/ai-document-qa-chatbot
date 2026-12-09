
console.log("TEST FILE STARTED");

import "dotenv/config";

console.log("ENV LOADED");

import {
  qdrantClient,
  initializeCollection,
} from "./src/services/qdrant.service.js";

console.log("QDRANT SERVICE IMPORTED");

try {
  console.log("Connecting to Qdrant...");

  await initializeCollection();

  console.log("Collection initialized!");

  const collections = await qdrantClient.getCollections();

  console.log("Connected successfully!");
  console.log("Available collections:", collections.collections);
} catch (error) {
  console.error("Qdrant connection failed:", error);
}
