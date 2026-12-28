const { chunkText } = require("./chunk.service");
const {
    generateEmbedding,
} = require("./embedding.service");

const processDocument = async (text) => {
    const chunks = chunkText(text, 300, 50);

    const processedChunks = [];

    for (let i = 0; i < chunks.length; i++) {
        const embedding = await generateEmbedding(chunks[i]);

        processedChunks.push({
            chunkIndex: i,
            content: chunks[i],
            embedding,
        });
    }

    return processedChunks;
};

module.exports = {
    processDocument,
};