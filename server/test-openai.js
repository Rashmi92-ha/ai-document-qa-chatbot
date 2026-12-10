import "dotenv/config";

import { generateAnswer } from "./src/services/llm.service.js";

const question = "Which frontend technologies are mentioned?";

const context = `
Angular is a TypeScript-based frontend framework.
The document also mentions TypeScript, JavaScript, React, HTML, and CSS.
`;

try {
  console.log("Connecting to OpenAI...");

  const answer = await generateAnswer(question, context);

  console.log("\nOpenAI response:");
  console.log(answer);
} catch (error) {
  console.error("OpenAI request failed:", error.message);
}
