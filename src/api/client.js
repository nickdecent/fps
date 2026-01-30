import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
};

export const googleLogin = async (token) => {
    const response = await api.post('/auth/google-login', { token });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
};

export const register = async (email, password) => {
    return await api.post('/auth/register', { email, password });
};

export const fetchProducts = async (category) => {
    const params = category ? { category } : {};
    const response = await api.get('/inventory', { params });
    return response.data;
};

export const createProduct = async (product) => {
    return await api.post('/inventory', product);
};

export const updateProduct = async (id, product) => {
    return await api.put(`/inventory/${id}`, product);
};

export const deleteProduct = async (id) => {
    return await api.delete(`/inventory/${id}`);
};

// Builds
export const saveBuild = async (name, parts, totalPrice) => {
    return await api.post('/builds', { name, parts, totalPrice });
};

export const fetchMyBuilds = async () => {
    const response = await api.get('/builds');
    return response.data;
};

export const deleteBuild = async (id) => {
    return await api.delete(`/builds/${id}`);
};

export default api;
