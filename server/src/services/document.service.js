import { deleteDocumentChunks, storeDocumentChunks } from "./qdrant.service.js";

export const replaceDocumentChunks = async (fileName, chunks) => {
  if (!fileName || !Array.isArray(chunks) || chunks.length === 0) {
    throw new Error("Valid file name and chunks are required");
  }

  // Remove previously stored chunks
  await deleteDocumentChunks(fileName);

  // Store the new chunks
  const totalStored = await storeDocumentChunks(fileName, chunks);

  return {
    fileName,
    totalStored,
    message: "Document chunks replaced successfully",
  };
};
