require("dotenv").config();

const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
    host: "localhost",
    port: 8000,
    ssl: false,
});

const testChroma = async () => {
    try {
        const heartbeat = await client.heartbeat();

        console.log("ChromaDB connected!");
        console.log("Heartbeat:", heartbeat);

        const collection = await client.getOrCreateCollection({
            name: "documents",
            embeddingFunction: null,
            metadata: {
                "hnsw:space": "cosine",
            },
        });

        console.log("Collection ready:", collection.name);
    } catch (error) {
        console.error("Error:", error.message);
    }
};

testChroma();