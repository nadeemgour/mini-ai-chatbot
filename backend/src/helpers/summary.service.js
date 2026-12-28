const aiService = require('./ai.service');

const generateSummary = async (previousSummary, messages) => {
    const conversationText = messages
        .map((item) => `${item.role}: ${item.content}`)
        .join('\n');

    const response = await aiService.sendMessage([
        {
            role: 'system',
            content: `
                Summarize the conversation.
                Preserve important facts, user preferences,
                goals, decisions and ongoing tasks.
                Do not invent information.
                Return only the summary.
            `,
        },
        {
            role: 'user',
            content: `
                Previous summary:
                ${previousSummary || 'No previous summary.'}

                New messages:
                ${conversationText}
            `,
        },
    ]);

    return response.reply;
};

module.exports = {
    generateSummary,
};