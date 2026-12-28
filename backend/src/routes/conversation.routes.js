
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/auth.middleware');
const conversationController = require('../controllers/conversation.controller');

router.use(authMiddleware);
router.get('/', conversationController.getAllConversations);
router.get('/:conversationId/messages', conversationController.getConversationMessages);
router.patch('/:conversationId', conversationController.renameConversation);
router.delete('/:conversationId', conversationController.deleteConversation);

module.exports = router;
