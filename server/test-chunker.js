import { splitIntoChunks } from "./src/services/chunker.service.js";

const sampleText = `
Angular is a TypeScript-based frontend framework. It helps developers build scalable web applications.
React is a JavaScript library for building user interfaces. It supports reusable components.

Node.js allows JavaScript to run outside the browser. Express.js is commonly used to build backend APIs.
`;

const chunks = splitIntoChunks(sampleText, 100, 30);

console.log("Total chunks:", chunks.length);

chunks.forEach((chunk, index) => {
  console.log(`\nChunk ${index + 1}`);
  console.log("Start:", chunk.start);
  console.log("End:", chunk.end);
  console.log("Content:", chunk.content);
});
