
const { Conversation, Message } = require('../database/models');
const sequelize = require('../database/config/connection');

// Get all conversations
const getAllConversations = async (userId, query) => {
    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(
        Math.max(parseInt(query.limit, 10) || 10, 1),
        100
    );

    const offset = (page - 1) * limit;

    const { count, rows } = await Conversation.findAndCountAll({
        where: { userId },
        order: [['updatedAt', 'DESC']],
        limit,
        offset,
    });

    return {
        conversations: rows,
        pagination: {
            total: count,
            page,
            limit,
            totalPages: Math.ceil(count / limit),
        },
    };
};

// Get messages from one conversation
const getConversationMessages = async (userId, conversationId, query) => {
    const conversation = await Conversation.findOne({
        where: {
            id: conversationId,
            userId,
        },
    });

    if (!conversation) return null;

    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(
        Math.max(parseInt(query.limit, 10) || 20, 1),
        100
    );

    const offset = (page - 1) * limit;

    const { count, rows } = await Message.findAndCountAll({
        where: { conversationId },
        order: [['createdAt', 'ASC']],
        limit,
        offset,
    });

    return {
        conversation,
        messages: rows,
        pagination: {
            total: count,
            page,
            limit,
            totalPages: Math.ceil(count / limit),
        },
    };
};

// Rename conversation
const renameConversation = async (userId, conversationId, title) => {
    const conversation = await Conversation.findOne({
        where: {
            id: conversationId,
            userId,
        },
    });

    if (!conversation) return null;

    await conversation.update({ title });

    return conversation;
};

// Delete conversation and its messages
const deleteConversation = async (userId, conversationId) => {
    const conversation = await Conversation.findOne({
        where: {
            id: conversationId,
            userId,
        },
    });

    if (!conversation) return null;

    await sequelize.transaction(async (transaction) => {
        await Message.destroy({
            where: { conversationId },
            transaction,
        });

        await conversation.destroy({ transaction });
    });

    return true;
};

module.exports = {
    getAllConversations,
    getConversationMessages,
    renameConversation,
    deleteConversation,
};
