
const { generateEmbedding } = require("./embedding.service");

const {
    searchSimilarChunks,
} = require("./vector-store.service");


const retrieveRelevantChunks = async (question, userId, limit = 3) => {
    if (!question || typeof question !== "string") {
        throw new Error("A valid question is required");
    }

    // 1. Convert question into an embedding
    const queryEmbedding = await generateEmbedding(question);

    // 2. Search ChromaDB
    const results = await searchSimilarChunks(queryEmbedding, userId, limit);

    // 3. Return relevant chunks
    const documents = results.documents?.[0] || [];
    const distances = results.distances?.[0] || [];
    const metadatas = results.metadatas?.[0] || [];

    return documents.map((content, index) => ({
        content,
        distance: distances[index],
        metadata: metadatas[index],
    }));
};

module.exports = {
    retrieveRelevantChunks,
};
