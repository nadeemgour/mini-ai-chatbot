const { chunkText } = require("../src/services/ai/chunk.service");

const text = `
Laravel is a PHP framework.
It provides routing and authentication.
Laravel supports database management.
Developers use Eloquent ORM to interact with databases.
Laravel also supports API development.
`;

const chunks = chunkText(text, 10, 2);

console.log("Total chunks:", chunks.length);

chunks.forEach((chunk, index) => {
    console.log(`\nChunk ${index + 1}:`);
    console.log(chunk);
});