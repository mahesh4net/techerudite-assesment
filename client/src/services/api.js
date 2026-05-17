import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Listing endpoints (read-only)
export const getCategories = async () => {
  const response = await api.get('/listing/categories');
  return response.data;
};

export const getProducts = async (params) => {
  const response = await api.get('/listing/products', { params });
  return response.data;
};

// Management endpoints (write operations)
export const createProduct = async (data) => {
  const response = await api.post('/manage/products', data);
  return response.data;
};

export const updateProduct = async (id, data) => {
  const response = await api.put(`/manage/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/manage/products/${id}`);
  return response.data;
};

export default api;
