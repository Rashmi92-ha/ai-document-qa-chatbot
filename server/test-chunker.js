import { splitIntoChunks } from "./src/services/chunker.service.js";

const sampleText = "A".repeat(2500);

const chunks = splitIntoChunks(sampleText);

console.log("Total chunks:", chunks.length);

chunks.forEach((chunk, index) => {
  console.log(`Chunk ${index + 1}:`);
  console.log("Length:", chunk.content.length);
  console.log("Start:", chunk.start);
  console.log("End:", chunk.end);
});
