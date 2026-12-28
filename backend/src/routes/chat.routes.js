const express = require('express');
const router = express.Router();

const chatController = require('../controllers/chat.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validateChatRequest = require('../middlewares/validateChatRequest');

router.post('/message', authMiddleware, validateChatRequest, chatController.sendMessage );
router.post("/:conversationId/regenerate",authMiddleware, chatController.regenerateResponse);

module.exports = router;