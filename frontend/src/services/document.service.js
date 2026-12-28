
import api from "./api";

const getDocuments = async () => {
    const response = await api.get("/documents");
    return response.data.data;
};

const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append("document", file);

    const response = await api.post("/documents/upload", formData);
    return response.data;
};

const deleteDocument = async (id) => {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
};

export default {
    getDocuments,
    uploadDocument,
    deleteDocument,
};
