const OpenAI = require('openai');
const config = require('../../../config/ai.config');

const client = new OpenAI({
    apiKey: config.openai.apiKey,
});

const sendMessage = async (messages) => {
    const { model } = config.openai;

    if (!config.openai.apiKey || !model) {
        throw new Error('OpenAI API key or model is missing.');
    }

    const response = await client.responses.create({
        model,
        input: messages,
    });

    return {
        reply: response.output_text,
    };
};

module.exports = { sendMessage };