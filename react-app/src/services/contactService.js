import api from './api';

export const sendMessage = (payload) => api.post('/contact/send', payload);
export const getContactMessages = (params) => api.get('/contact/messages', { params });
export const markContactMessageAsRead = (id) => api.put(`/contact/messages/${id}/read`);
