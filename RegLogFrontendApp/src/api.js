import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true, // Crucial for HTTP cookies transmission across ports
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

export const registerUser = async (userData) => {
  const response = await api.post('/api/reg', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/api/log', credentials);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/api/user/me');
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/api/log/logout');
  return response.data;
};

export const fetchProducts = async (category = '', search = '') => {
  const params = {};
  if (category && category !== 'All') params.category = category;
  if (search) params.search = search;
  const response = await api.get('/api/products', { params });
  return response.data;
};

export const fetchProductById = async (id) => {
  const response = await api.get(`/api/products/${id}`);
  return response.data;
};

export const placeOrder = async (orderData) => {
  const response = await api.post('/api/orders/checkout', orderData);
  return response.data;
};

export const fetchMyOrders = async () => {
  const response = await api.get('/api/orders/my-orders');
  return response.data;
};

export default api;
