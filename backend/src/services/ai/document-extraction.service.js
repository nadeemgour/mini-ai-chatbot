
const fs = require("fs/promises");
const { PDFParse } = require("pdf-parse");

const extractText = async (filePath, mimeType) => {
    if (!filePath) {
        throw new Error("File path is required");
    }

    const fileBuffer = await fs.readFile(filePath);

    if (mimeType === "application/pdf") {
        const parser = new PDFParse({
            data: fileBuffer,
        });

        try {
            const result = await parser.getText();
            return result.text;
        } finally {
            await parser.destroy();
        }
    }

    if (mimeType === "text/plain") {
        return fileBuffer.toString("utf-8");
    }

    throw new Error("Unsupported file type");
};

module.exports = { extractText };
