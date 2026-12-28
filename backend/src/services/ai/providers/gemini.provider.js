const config = require('../../../config/ai.config');
const { postJson } = require('./http.helper');

const sendMessage = async (messages) => {
    const { apiKey, model } = config.gemini;

    if (!apiKey || !model) {
        throw new Error('Gemini API key or model is missing.');
    }

    const contents = messages
        .filter(message => message.role !== 'system')
        .map(message => ({
            role: message.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: message.content }],
        }));

    const systemMessage = messages.find(
        message => message.role === 'system'
    );

    const body = { contents };

    if (systemMessage) {
        body.systemInstruction = {
            parts: [{ text: systemMessage.content }],
        };
    }

    const url =
        `https://generativelanguage.googleapis.com/v1beta/models/` +
        `${model}:generateContent?key=${apiKey}`;

    const data = await postJson(url, body);

    const reply = data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || '')
        .join('');

    if (!reply) {
        throw new Error('Gemini returned an empty response.');
    }

    return { reply };
};

module.exports = { sendMessage };