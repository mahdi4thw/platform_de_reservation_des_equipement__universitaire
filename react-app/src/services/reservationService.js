import api from './api';

export const getReservations = () => api.get('/reservations');
export const getReservation = (id) => api.get(`/reservations/${id}`);
export const createReservation = (payload) => api.post('/reservations', payload);
export const cancelReservation = (id) => api.put(`/reservations/${id}/annuler`);
export const confirmReservation = (id) => api.put(`/reservations/${id}/confirmer`);
export const rejectReservation = (id, payload) => api.put(`/reservations/${id}/rejeter`, payload);
export const getPendingReservations = () => api.get('/reservations?statut=en_attente');

