const documentService = require("../services/document.service");

const upload = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a file",
            });
        }

        const userId = req.user.id;

        const document = await documentService.uploadDocument(
            req.file,
            userId
        );

        return res.status(201).json({
            success: true,
            message: "Document uploaded and processed successfully",
            data: document,
        });
    } catch (error) {
        next(error);
    }
};


module.exports = { upload };