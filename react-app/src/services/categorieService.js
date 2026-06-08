import api from './api';

export const getCategories = () => api.get('/categories');
export const createCategorie = (payload) => api.post('/categories', payload);
export const updateCategorie = (id, payload) => api.put(`/categories/${id}`, payload);
export const deleteCategorie = (id) => api.delete(`/categories/${id}`);

