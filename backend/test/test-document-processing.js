require("dotenv").config();

const { processDocument, } = require("../src/services/ai/document-processing.service");

const test = async () => {
    try {
        const text = `
            Laravel is a PHP framework.
            It provides routing and authentication.
            Laravel supports database management.
            Developers use Eloquent ORM to interact with databases.
            Laravel also supports API development.
        `;

        const result = await processDocument(text);

        console.log("Total chunks:", result.length);

        result.forEach((item) => {
            console.log("\nChunk:", item.chunkIndex);
            console.log("Content:", item.content);
            console.log("Vector dimensions:", item.embedding.length);
        });
    } catch (error) {
        console.error(error);
    }
};

test();