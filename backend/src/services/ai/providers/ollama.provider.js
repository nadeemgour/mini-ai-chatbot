const config = require('../../../config/ai.config');
const { postJson } = require('./http.helper');

const sendMessage = async (messages) => {
    const { baseUrl, model } = config.ollama;

    if (!model) {
        throw new Error('Ollama model is missing.');
    }

    const data = await postJson(
        `${baseUrl}/api/chat`,
        {
            model,
            messages,
            stream: false,
            options: {
                num_ctx: config.ollama.numCtx,
                num_predict: config.ollama.numPredict,
            },
        }
    );

    const reply = data.message?.content;

    if (!reply) {
        throw new Error('Ollama returned an empty response.');
    }

    return {
        reply,
        model: data.model,
        usage: {
            promptTokens: data.prompt_eval_count,
            completionTokens: data.eval_count,
            totalDuration: data.total_duration,
        },
    };
};

module.exports = { sendMessage };