
const validateChatRequest = (req, res, next) => {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({
            success: false,
            message: 'A valid message is required.'
        });
    }
    
    const MAX_MESSAGE_LENGTH = 10000;
    if (message.length > MAX_MESSAGE_LENGTH) {
        return res.status(400).json({
            success: false,
            message: `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`
        });
    }

    next();
};

module.exports = validateChatRequest;