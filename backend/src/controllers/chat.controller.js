
const chatService = require('../services/chat.service');

const sendMessage = async (req, res, next) => {
    try {
        const { message, conversationId } = req.body;

        const userId = req.user.id;

        const response = await chatService.sendMessage(
            userId,
            message,
            conversationId || null
        );

        return res.status(200).json({
            success: true,
            data: response,
        });
    } catch (error) {
        next(error);
    }
};

const regenerateResponse = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { conversationId } = req.params;

        const response = await chatService.regenerateResponse(
            userId,
            conversationId
        );

        return res.status(200).json({
            success: true,
            message: "Response regenerated successfully.",
            data: response,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    sendMessage,
    regenerateResponse
};
