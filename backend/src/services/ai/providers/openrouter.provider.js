const config = require('../../../config/ai.config');
const { postJson } = require('./http.helper');

const sendMessage = async (messages) => {
    const { apiKey, model, baseUrl } = config.openrouter;

    if (!apiKey || !model) {
        throw new Error('OpenRouter API key or model is missing.');
    }

    const data = await postJson(
        `${baseUrl}/chat/completions`,
        {
            model,
            messages,
        },
        {
            Authorization: `Bearer ${apiKey}`,
        }
    );

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
        throw new Error('OpenRouter returned an empty response.');
    }

    return { reply };
};

module.exports = { sendMessage };