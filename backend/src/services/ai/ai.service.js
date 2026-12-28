const { getProvider } = require('./ai.factory');

const sendMessage = async (messages) => {
    const provider = getProvider();
     
    return await provider.sendMessage(messages);
};

module.exports = { sendMessage };