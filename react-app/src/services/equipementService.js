import api from './api';

export const getEquipements = (params) => api.get('/equipements', { params });
export const getEquipement = (id) => api.get(`/equipements/${id}`);
export const createEquipement = (payload) => api.post('/equipements', payload);
export const updateEquipement = (id, payload) => {
  if (payload instanceof FormData) {
    payload.append('_method', 'PUT');
    return api.post(`/equipements/${id}`, payload);
  }

  return api.put(`/equipements/${id}`, payload);
};
export const deleteEquipement = (id) => api.delete(`/equipements/${id}`);
export const getDisponibilite = (id) => api.get(`/equipements/${id}/disponibilite`);
