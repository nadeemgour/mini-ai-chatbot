
import api from "./api";

const register = async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data.data;
};

const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data.data;
};

const getProfile = async () => {
    const response = await api.get("/auth/profile");
    return response.data.data.user;
};

export default {
    register,
    login,
    getProfile,
};
