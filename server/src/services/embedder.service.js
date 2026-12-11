import { pipeline } from "@huggingface/transformers";

const MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2";

let embeddingPipelinePromise = null;

// Load the model once and reuse it
const getEmbeddingPipeline = async () => {
  if (!embeddingPipelinePromise) {
    embeddingPipelinePromise = pipeline("feature-extraction", MODEL_NAME).catch(
      (error) => {
        embeddingPipelinePromise = null;
        throw error;
      },
    );
  }

  return embeddingPipelinePromise;
};

// Generate embeddings for multiple texts
export const generateEmbeddings = async (texts) => {
  if (
    !Array.isArray(texts) ||
    texts.length === 0 ||
    texts.some((text) => typeof text !== "string" || !text.trim())
  ) {
    throw new Error("A non-empty array of valid texts is required");
  }

  const extractor = await getEmbeddingPipeline();

  const BATCH_SIZE = 8;
  const allEmbeddings = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);

    const output = await extractor(batch, {
      pooling: "mean",
      normalize: true,
    });

    const dimensions = output.dims[output.dims.length - 1];
    const batchSize = output.dims[0];

    for (let index = 0; index < batchSize; index++) {
      const start = index * dimensions;
      const end = start + dimensions;

      allEmbeddings.push(Array.from(output.data.slice(start, end)));
    }
  }

  return allEmbeddings;
};

// Generate an embedding for a single text
export const generateEmbedding = async (text) => {
  const embeddings = await generateEmbeddings([text]);

  return embeddings[0];
};
