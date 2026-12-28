
require("dotenv").config();

const { processDocument } = require("../src/services/ai/document-processing.service");

const {
    storeChunks,
    searchSimilarChunks,
} = require("../src/services/ai/vector-store.service");

const test = async () => {
    try {
        const text = `
            Laravel is a PHP framework.
            It provides routing and authentication.
            Laravel supports database management.
            Developers use Eloquent ORM to interact with databases.
            Laravel also supports API development.
        `;

        // 1. Process document
        const chunks = await processDocument(text);

        console.log("Document processed:", chunks.length);

        // 2. Store chunks in ChromaDB
        const stored = await storeChunks("document_1", chunks);

        console.log("Stored:", stored);

        // 3. Generate query embedding
        const { generateEmbedding } = require("../src/services/ai/embedding.service");

        const queryEmbedding = await generateEmbedding(
            "How does Laravel manage databases?"
        );

        // 4. Search ChromaDB
        const results = await searchSimilarChunks(queryEmbedding, 3);

        console.log("\nSearch results:");

        console.log("Documents:", results.documents);
        console.log("Distances:", results.distances);

    } catch (error) {
        console.error("Test failed:", error);
    }
};

test();
