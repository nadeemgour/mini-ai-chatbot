require("dotenv").config();

const {
    generateEmbedding,
} = require("../src/services/ai/embedding.service");

const testEmbedding = async () => {
    try {
        const vector = await generateEmbedding(
            "Laravel is a PHP framework."
        );

        console.log("Embedding generated!");
        console.log("Vector dimensions:", vector.length);
        console.log("First 5 values:", vector.slice(0, 5));
    } catch (error) {
        console.error(error.message);
    }
};

testEmbedding();