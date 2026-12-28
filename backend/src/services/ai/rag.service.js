
const { sendMessage } = require("./ai.service");

const {
    retrieveRelevantChunks,
} = require("./retrieval.service");

const answerWithRag = async (messages, userId, limit = 3) => {
    if (!Array.isArray(messages) || messages.length === 0) {
        throw new Error("Messages are required");
    }

    // Find the latest user message
    const latestUserMessage = [...messages]
        .reverse()
        .find((message) => message.role === "user");

    if (!latestUserMessage || typeof latestUserMessage.content !== "string") {
        throw new Error("A valid user question is required");
    }

    // Retrieve relevant document chunks
    const chunks = await retrieveRelevantChunks(
        latestUserMessage.content,
        userId,
        limit
    );

    // Prepare document context
    const context = chunks
        .map((chunk, index) => {
            return `Document ${index + 1}:\n${chunk.content}`;
        })
        .join("\n\n");

    // Add document context to the AI prompt
    const ragInstruction = {
        role: "system",
        content: `
You are an AI assistant answering questions using the provided documents.

Rules:
1. Use the document context to answer the user's question.
2. Do not invent information that is not present in the documents.
3. If the answer is not available in the context, clearly say so.

Document context:
${context || "No relevant documents were found."}
`,
    };

    const updatedMessages = [
        ragInstruction,
        ...messages,
    ];

    // Generate the final answer using the existing AI provider
    return await sendMessage(updatedMessages);
};

module.exports = {
    answerWithRag,
};
