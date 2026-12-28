
const conversationService = require('../services/conversation.service');

// GET /api/conversations
const getAllConversations = async (req, res, next) => {
    try {
        const result = await conversationService.getAllConversations(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/conversations/:conversationId/messages
const getConversationMessages = async (req, res, next) => {
    try {
        const result = await conversationService.getConversationMessages(
            req.user.id,
            req.params.conversationId,
            req.query
        );

        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found.',
            });
        }

        return res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// PATCH /api/conversations/:conversationId
const renameConversation = async (req, res, next) => {
    try {
        const { title } = req.body;

        if (typeof title !== 'string' || !title.trim() || title.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Title must be between 1 and 100 characters.',
            });
        }

        const conversation = await conversationService.renameConversation(
            req.user.id,
            req.params.conversationId,
            title.trim()
        );

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found.',
            });
        }

        return res.status(200).json({
            success: true,
            data: conversation,
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/conversations/:conversationId
const deleteConversation = async (req, res, next) => {
    try {
        const deleted = await conversationService.deleteConversation(
            req.user.id,
            req.params.conversationId
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found.',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Conversation deleted successfully.',
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllConversations,
    getConversationMessages,
    renameConversation,
    deleteConversation,
};
