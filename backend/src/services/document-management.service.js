const fs = require("fs/promises");

const { Document } = require("../database/models");

const {
    deleteDocumentChunks,
} = require("./ai/vector-store.service");

const getDocuments = async (userId) => {
    return await Document.findAll({
        where: { userId },
        attributes: [
            "id",
            "originalName",
            "mimeType",
            "fileSize",
            "status",
            "createdAt",
        ],
        order: [["createdAt", "DESC"]],
    });
};

const deleteDocument = async (documentId, userId) => {
    const document = await Document.findOne({
        where: {
            id: documentId,
            userId,
        },
    });

    if (!document) {
        throw new Error("Document not found");
    }

    await deleteDocumentChunks(document.id, userId);

    try {
        await fs.unlink(document.filePath);
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }

    await document.destroy();

    return { message: "Document deleted successfully" };
};

module.exports = {
    getDocuments,
    deleteDocument,
};