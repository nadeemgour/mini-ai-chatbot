
import api from "./api";

const sendMessage = async (message, conversationId = null) => {
    const payload = { message };

    if (conversationId) {
        payload.conversationId = conversationId;
    }

    const response = await api.post("/chat/message", payload);
    return response.data.data;
};

const getConversations = async (page = 1, limit = 50) => {
    const response = await api.get("/conversations", {
        params: { page, limit },
    });

    return response.data.data;
};

const getMessages = async (conversationId, page = 1, limit = 100) => {
    const response = await api.get(
        `/conversations/${conversationId}/messages`,
        { params: { page, limit } }
    );

    return response.data.data;
};

const renameConversation = async (conversationId, title) => {
    const response = await api.patch(
        `/conversations/${conversationId}`,
        { title }
    );

    return response.data.data;
};

const deleteConversation = async (conversationId) => {
    const response = await api.delete(`/conversations/${conversationId}`);
    return response.data.data;
};

const regenerateResponse = async (conversationId) => {
    const response = await api.post(
        `/chat/${conversationId}/regenerate`
    );
    return response.data.data;
};

export default {
    sendMessage,
    getConversations,
    getMessages,
    renameConversation,
    deleteConversation,
    regenerateResponse
};
