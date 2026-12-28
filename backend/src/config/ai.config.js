require('dotenv').config();

const aiConfig = {
    provider: process.env.AI_PROVIDER,
    openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL,
    },
    gemini: {
        apiKey: process.env.GEMINI_API_KEY,
        model: process.env.GEMINI_MODEL,
    },

    groq: {
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_MODEL,
        baseUrl: 'https://api.groq.com/openai/v1',
    },

    openrouter: {
        apiKey: process.env.OPENROUTER_API_KEY,
        model: process.env.OPENROUTER_MODEL,
        baseUrl: 'https://openrouter.ai/api/v1',
    },

    ollama: {
        baseUrl: process.env.OLLAMA_BASE_URL,
        model: process.env.OLLAMA_MODEL,
        numCtx: 4096,
        numPredict: 512,
    },
};

module.exports = aiConfig;