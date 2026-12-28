
const aiService = require('./ai.service');

const generateSummary = async (previousSummary, messages) => {
    const conversationText = messages
        .map((item) => `${item.role}: ${item.content}`)
        .join('\n');

    const response = await aiService.sendMessage([
        {
            role: 'system',
            content: `
You are a conversation summarization assistant.

Create a short summary of the conversation.

Preserve important information:
- User name and preferences
- Goals and interests
- Important facts
- Decisions and ongoing tasks

Do not invent information.
Return only the updated summary.
            `.trim(),
        },
        {
            role: 'user',
            content: `
Previous summary:
${previousSummary || 'No previous summary.'}

New conversation messages:
${conversationText}

Create an updated summary.
            `.trim(),
        },
    ]);

    return response.reply;
};

module.exports = { generateSummary };
