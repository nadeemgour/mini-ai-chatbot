
require("dotenv").config();

const {
    retrieveRelevantChunks,
} = require("../src/services/ai/retrieval.service");

const test = async () => {
    try {
        const question = "How does Laravel manage databases?";

        const results = await retrieveRelevantChunks(question, 3);

        console.log("Question:", question);
        console.log("\nRetrieved chunks:");

        results.forEach((item, index) => {
            console.log(`\nResult ${index + 1}`);
            console.log("Content:", item.content);
            console.log("Distance:", item.distance);
            console.log("Metadata:", item.metadata);
        });

    } catch (error) {
        console.error("Retrieval failed:", error);
    }
};

test();
