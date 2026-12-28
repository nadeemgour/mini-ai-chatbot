const providers = {
    openai: require('./providers/openai.provider'),
    gemini: require('./providers/gemini.provider'),
    groq: require('./providers/groq.provider'),
    openrouter: require('./providers/openrouter.provider'),
    ollama: require('./providers/ollama.provider'),
};

const getProvider = () => {
    const config = require('../../config/ai.config');
    
    const provider = providers[config.provider];

    if (!provider) {
        throw new Error(
            `Unsupported AI provider: ${config.provider}`
        );
    }

    return provider;
};

module.exports = { getProvider };