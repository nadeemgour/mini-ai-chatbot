const documentService = require("../services/document-management.service");

const getDocuments = async (req, res, next) => {
    try {
        const documents = await documentService.getDocuments(req.user.id);

        res.status(200).json({
            success: true,
            data: documents,
        });
    } catch (error) {
        next(error);
    }
};

const deleteDocument = async (req, res, next) => {
    try {
        const result = await documentService.deleteDocument(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDocuments,
    deleteDocument,
};