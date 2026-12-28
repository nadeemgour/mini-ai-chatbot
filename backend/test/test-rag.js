
require("dotenv").config();

const {
    answerWithRag,
} = require("../src/services/ai/rag.service");

const test = async () => {
    try {
        const messages = [
            {
                role: "user",
                content: "How does Laravel manage databases?",
            },
        ];

        const response = await answerWithRag(messages);

        console.log("\nRAG Answer:");
        console.log(response);

    } catch (error) {
        console.error("RAG test failed:", error);
    }
};

test();
