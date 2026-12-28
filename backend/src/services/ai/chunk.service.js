const chunkText = (text, chunkSize = 300, overlap = 50) => {
    if (!text || typeof text !== "string") {
        throw new Error("Valid text is required");
    }

    if (overlap >= chunkSize || overlap < 0) {
        throw new Error("Overlap must be smaller than chunk size");
    }

    const words = text.trim().split(/\s+/);
    const chunks = [];

    let start = 0;

    while (start < words.length) {
        const end = Math.min(start + chunkSize, words.length);

        chunks.push(words.slice(start, end).join(" "));

        if (end === words.length) break;

        start += chunkSize - overlap;
    }

    return chunks;
};

module.exports = { chunkText };