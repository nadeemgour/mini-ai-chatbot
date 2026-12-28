
const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
    host: "localhost",
    port: 8000,
    ssl: false,
});

const COLLECTION_NAME = "documents";

const getCollection = async () => {
    return await client.getOrCreateCollection({
        name: COLLECTION_NAME,
        embeddingFunction: null,
        metadata: {
            "hnsw:space": "cosine",
        },
    });
};

// Store document chunks and their embeddings
const storeChunks = async (documentId, chunks, userId) => {
    if (!documentId || !userId || !Array.isArray(chunks) || chunks.length === 0) {
        throw new Error("Document ID, user ID and chunks are required");
    }

    const collection = await getCollection();

    await collection.upsert({
        ids: chunks.map((chunk) => `${documentId}_${chunk.chunkIndex}`),
        embeddings: chunks.map((chunk) => chunk.embedding),
        documents: chunks.map((chunk) => chunk.content),
        metadatas: chunks.map((chunk) => ({
            documentId: String(documentId),
            userId: String(userId),
            chunkIndex: chunk.chunkIndex,
        })),
    });

    return { documentId, storedChunks: chunks.length };
};

// Search for similar document chunks
const searchSimilarChunks = async (queryEmbedding, userId, limit = 5) => {
    if (!Array.isArray(queryEmbedding) || !userId) {
        throw new Error("Query embedding and user ID are required");
    }

    const collection = await getCollection();

    return await collection.query({
        queryEmbeddings: [queryEmbedding],
        nResults: limit,
        where: {
            userId: String(userId),
        },
    });
};

const deleteDocumentChunks = async (documentId, userId) => {
    const collection = await getCollection();

    await collection.delete({
        where: {
            $and: [
                { documentId: String(documentId) },
                { userId: String(userId) },
            ],
        },
    });
};

module.exports = {
    storeChunks,
    searchSimilarChunks,
    deleteDocumentChunks
};
