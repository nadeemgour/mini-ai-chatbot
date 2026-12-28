const generateEmbedding = async (text) => {
    if (!text || typeof text !== "string") {
        throw new Error("Text is required to generate embedding");
    }

    const baseUrl = process.env.OLLAMA_BASE_URL;
    const model = process.env.OLLAMA_EMBEDDING_MODEL;

    const response = await fetch(`${baseUrl}/api/embed`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model,
            input: text,
        }),
    });

    if (!response.ok) {
        throw new Error(`Embedding request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!data.embeddings?.[0]) {
        throw new Error("Embedding vector was not returned");
    }

    return data.embeddings[0];
};

module.exports = {
    generateEmbedding,
};