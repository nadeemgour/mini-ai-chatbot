
const { Op } = require('sequelize');
// const aiService = require('./ai/ai.service');
const ragService = require('./ai/rag.service');
const summaryService = require('./ai/summary.service');
const { estimateTokens } = require('../helpers/token.helper');



const MAX_INPUT_TOKENS = 3000;

// Adjust this import if your models/index.js exports
// models using a different structure.
const { Conversation, Message } = require('../database/models');


// Keep the newest messages within the token budget.
const getRecentMessages = (messages, maxTokens) => {
    const selectedMessages = [];
    let totalTokens = 0;

    for (let i = messages.length - 1; i >= 0; i--) {
        const message = messages[i];
        const messageTokens = estimateTokens(message.content);

        if (totalTokens + messageTokens > maxTokens) {
            break;
        }

        selectedMessages.unshift(message);
        totalTokens += messageTokens;
    }

    return selectedMessages;
};

const prepareConversationContext = async (conversation) => {
    const messages = await Message.findAll({
        where: {
            conversationId: conversation.id,
            ...(conversation.summaryThroughMessageId
                ? {
                    id: {
                        [Op.gt]: conversation.summaryThroughMessageId,
                    },
                }
                : {}),
        },
        order: [['id', 'ASC']],
    });

    const totalTokens = messages.reduce(
        (total, item) => total + estimateTokens(item.content),
        0
    );

    if (totalTokens > 2500 && messages.length > 10) {
        const oldMessages = messages.slice(0, -10);

        const newSummary = await summaryService.generateSummary(
            conversation.summary,
            oldMessages
        );

        const lastMessage = oldMessages[oldMessages.length - 1];

        await conversation.update({
            summary: newSummary,
            summaryThroughMessageId: lastMessage.id,
        });

        return messages.slice(-10);
    }

    return messages;
};


const sendMessage = async (userId, message, conversationId = null) => {
    let conversation;

    // 1. Find or create conversation
    if (conversationId) {
        conversation = await Conversation.findOne({
            where: {
                id: conversationId,
                userId,
            },
        });

        if (!conversation) {
            throw new Error('Conversation not found.');
        }
    } else {
        conversation = await Conversation.create({
            userId,
            title: message.substring(0, 50),
        });
    }

    // 2. Prepare conversation history
    const recentMessages = await prepareConversationContext(conversation);

    // 3. Build AI messages
    const messages = [];

    if (conversation.summary) {
        messages.push({
            role: 'system',
            content: `Summary of earlier conversation:\n${conversation.summary}`,
        });
    }

    messages.push(
        ...recentMessages.map((item) => ({
            role: item.role,
            content: item.content,
        }))
    );

    // 4. Add latest user message
    messages.push({
        role: 'user',
        content: message,
    });

    // 5. Get AI response
    // const response = await aiService.sendMessage(messages);
    const response = await ragService.answerWithRag(messages, userId);

    // 6. Save messages
    await Message.bulkCreate([
        {
            conversationId: conversation.id,
            role: 'user',
            content: message,
        },
        {
            conversationId: conversation.id,
            role: 'assistant',
            content: response.reply,
        },
    ]);

    // 7. Update conversation activity
    await conversation.update({
        updatedAt: new Date(),
    });

    return {
        conversationId: conversation.id,
        reply: response.reply,
        model: response.model,
        usage: response.usage,
    };
};



const regenerateResponse = async (userId, conversationId) => {
    // 1. Find the user's conversation
    const conversation = await Conversation.findOne({
        where: {
            id: conversationId,
            userId,
        },
    });

    if (!conversation) {
        throw new Error('Conversation not found.');
    }

    // 2. Get conversation messages
    const allMessages = await Message.findAll({
        where: {
            conversationId: conversation.id,
        },
        order: [['id', 'ASC']],
    });

    if (allMessages.length < 2) {
        throw new Error('Not enough messages to regenerate.');
    }

    // 3. Find the latest assistant response
    const lastMessage = allMessages[allMessages.length - 1];

    if (lastMessage.role !== 'assistant') {
        throw new Error('No assistant response available to regenerate.');
    }

    // 4. Find the latest user question
    const lastUserMessage = [...allMessages]
        .reverse()
        .find((item) => item.role === 'user');

    if (!lastUserMessage) {
        throw new Error('User question not found.');
    }

    // 5. Prepare conversation context
    const recentMessages = await prepareConversationContext(conversation);

    const messages = [];

    if (conversation.summary) {
        messages.push({
            role: 'system',
            content: `Summary of earlier conversation:\n${conversation.summary}`,
        });
    }

    // Exclude the old assistant response
    messages.push(
        ...recentMessages
            .filter((item) => item.id !== lastMessage.id)
            .map((item) => ({
                role: item.role,
                content: item.content,
            }))
    );

    // 6. Generate a new AI response
    const response = await ragService.answerWithRag(messages, userId);

    // 7. Update the existing assistant message
    await lastMessage.update({
        content: response.reply,
    });

    // 8. Update conversation activity
    await conversation.update({
        updatedAt: new Date(),
    });

    return {
        conversationId: conversation.id,
        reply: response.reply,
        model: response.model,
        usage: response.usage,
    };
};

module.exports = {
    sendMessage,
    regenerateResponse
};
 