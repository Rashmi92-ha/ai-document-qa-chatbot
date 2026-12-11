import { QdrantClient } from "@qdrant/js-client-rest";
import crypto from "node:crypto";

const COLLECTION_NAME = process.env.QDRANT_COLLECTION;
const VECTOR_SIZE = 384;

export const qdrantClient = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY || undefined,
});

export const initializeCollection = async () => {
  const collections = await qdrantClient.getCollections();

  const collectionExists = collections.collections.some(
    (collection) => collection.name === COLLECTION_NAME,
  );

  if (!collectionExists) {
    await qdrantClient.createCollection(COLLECTION_NAME, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine",
      },
    });

    console.log(`Collection '${COLLECTION_NAME}' created successfully`);
  } else {
    console.log(`Collection '${COLLECTION_NAME}' already exists`);
  }

  // Check whether the fileName payload index already exists.
  const collectionInfo = await qdrantClient.getCollection(COLLECTION_NAME);

  const fileNameIndex = collectionInfo.payload_schema?.fileName;

  if (!fileNameIndex) {
    await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
      field_name: "fileName",
      field_schema: "keyword",
      wait: true,
    });

    console.log("Payload index 'fileName' created successfully");
  } else {
    console.log("Payload index 'fileName' already exists");
  }
};

export const storeDocumentChunks = async (fileName, chunks) => {
  if (!fileName || !Array.isArray(chunks) || chunks.length === 0) {
    throw new Error("Valid file name and chunks are required");
  }

  const points = chunks.map((chunk, index) => {
    if (
      !chunk.content ||
      !Array.isArray(chunk.embedding) ||
      chunk.embedding.length !== VECTOR_SIZE
    ) {
      throw new Error(`Invalid chunk or embedding at index ${index}`);
    }

    return {
      id: crypto.randomUUID(),
      vector: chunk.embedding,
      payload: {
        fileName,
        chunkIndex: index,
        content: chunk.content,
        start: chunk.start,
        end: chunk.end,
      },
    };
  });

  await qdrantClient.upsert(COLLECTION_NAME, {
    wait: true,
    points,
  });

  console.log(`${points.length} chunks stored successfully`);

  return points.length;
};

export const searchSimilarChunks = async (
  embedding,
  limit = 3,
  fileName = null,
) => {
  if (!Array.isArray(embedding) || embedding.length !== VECTOR_SIZE) {
    throw new Error("A valid query embedding is required");
  }

  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Limit must be a positive integer");
  }

  const filter = fileName
    ? {
        must: [
          {
            key: "fileName",
            match: {
              value: fileName,
            },
          },
        ],
      }
    : undefined;

  const result = await qdrantClient.query(COLLECTION_NAME, {
    query: embedding,
    limit,
    filter,
    with_payload: true,
    with_vector: false,
  });

  return result.points;
};

export const deleteDocumentChunks = async (fileName) => {
  if (typeof fileName !== "string" || !fileName.trim()) {
    throw new Error("A valid file name is required");
  }

  const result = await qdrantClient.delete(COLLECTION_NAME, {
    filter: {
      must: [
        {
          key: "fileName",
          match: {
            value: fileName,
          },
        },
      ],
    },
    wait: true,
  });

  console.log(`Existing chunks deleted for: ${fileName}`);

  return result;
};
