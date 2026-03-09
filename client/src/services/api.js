import axios from 'axios';

// Configure the base API URL using environment variables
const API_URL = import.meta.env.VITE_API_URL || '';

// Create an Axios instance
const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('earthybasket_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

/**
 * Fetch all products from the backend
 * @returns {Promise<Array>} Array of product objects
 */
export const fetchProducts = async () => {
    try {
        const response = await api.get('/api/products');
        return response.data;
    } catch (error) {
        console.error('Error fetching products from API:', error);
        throw error;
    }
};

/**
 * Fetch a single product by ID
 * @param {string} id - The product ID
 * @returns {Promise<Object>} Product object
 */
export const fetchProductById = async (id) => {
    try {
        const response = await api.get(`/api/products/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching product ${id} from API:`, error);
        throw error;
    }
};

/**
 * Create a new order
 * @param {Object} orderData - The order details
 * @returns {Promise<Object>} The created order
 */
export const createOrder = async (orderData) => {
    try {
        const response = await api.post('/api/orders', orderData);
        return response.data;
    } catch (error) {
        console.error('Error creating order from API:', error);
        throw error;
    }
};

export const fetchUserOrders = async (userId) => {
    const response = await api.get(`/api/orders/user/${userId}`);
    return response.data;
};

export const cancelOrder = async (orderId) => {
    const response = await api.put(`/api/orders/${orderId}/cancel`);
    return response.data;
};

export const sendOtp = async (data) => {
    const response = await api.post('/api/auth/send-otp', data);
    return response.data;
};

export const verifyOtp = async (data) => {
    const response = await api.post('/api/auth/verify-otp', data);
    return response.data;
};

export const loginUser = async (data) => {
    const response = await api.post('/api/auth/login', data);
    return response.data;
};

export const fetchProfile = async () => {
    const response = await api.get('/api/auth/profile');
    return response.data;
};

export const submitSupportRequest = async (data) => {
    const response = await api.post('/api/support/report', data);
    return response.data;
};

export default api;
