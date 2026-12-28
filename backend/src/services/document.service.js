const fs = require("fs/promises");

const { Document } = require("../database/models");

const { extractText } = require("./ai/document-extraction.service");
const { processDocument } = require("./ai/document-processing.service");
const { storeChunks } = require("./ai/vector-store.service");

const uploadDocument = async (file, userId) => {
    let document;

    try {
        document = await Document.create({
            userId,
            originalName: file.originalname,
            filePath: file.path,
            mimeType: file.mimetype,
            fileSize: file.size,
            status: "processing",
        });

        const extractedText = await extractText(
            file.path,
            file.mimetype
        );

        if (!extractedText.trim()) {
            throw new Error("No readable text found in document");
        }

        const chunks = await processDocument(extractedText);

        await storeChunks(document.id, chunks, userId);
        

        await document.update({
            status: "completed",
        });

        return document;
    } catch (error) {
        if (document) {
            await document.update({ status: "failed" });
        }

        throw error;
    }
};

module.exports = { uploadDocument };