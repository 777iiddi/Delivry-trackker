import axios from "axios";
import { API_URL } from "../utils/constants";

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Helper to extract error message
export const getErrorMsg = (e) => {
    if (e.response && e.response.data) {
        if (typeof e.response.data === 'string') return e.response.data;
        if (typeof e.response.data === 'object') return JSON.stringify(e.response.data);
    }
    return e.message;
};

export const login = async (username, password) => {
    const response = await api.post("/auth/token", { username, password });
    return response.data;
};

export const register = async (user) => {
    return await api.post("/auth/register", user);
};

export const getColis = async (trackingNumber) => {
    return await api.get(`/colis/api/colis/search/by-tracking?trackingNumber=${trackingNumber}`);
};

export const getMyColis = async (username) => {
    return await api.get(`/colis/api/colis/search/by-username?username=${username}`);
};

export const getColisByStatus = async (status) => {
    return await api.get(`/colis/api/colis/search/by-status?status=${status}`);
};

export const createColis = async (colisData) => {
    return await api.post("/colis/api/colis", colisData);
};

export const updateLivraison = async (id, action) => {
    return await api.put(`/livraisons/livraisons/${id}/${action}`);
};

export default api;
