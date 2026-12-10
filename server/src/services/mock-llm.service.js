export const generateMockAnswer = async (question, context) => {
  if (typeof question !== "string" || !question.trim()) {
    throw new Error("A valid question is required");
  }

  if (typeof context !== "string" || !context.trim()) {
    return "I couldn't find relevant information in the uploaded documents.";
  }

  return `Mock answer (LLM integration pending):

Your question: ${question}

Based on the retrieved document content:

${context}

Note: This is a mock response. A real LLM will generate a natural-language answer using this context.`;
};
