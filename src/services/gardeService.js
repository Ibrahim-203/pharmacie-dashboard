import api from './api';

export const gardeService = {

  // 🔹 Récupérer toutes les gardes
  getAllGardes: async () => {
    const response = await api.get('/gardes');
    return response.data;
  },

  // 🔹 Récupérer une garde par ID
  getGardeById: async (id) => {
    const response = await api.get(`/gardes/${id}`);
    return response.data;
  },

  // 🔹 Créer une garde
  createGarde: async (data) => {
    const response = await api.post('/gardes', data);
    return response.data;
  },

  // 🔥 🔥 🔥 Créer plusieurs gardes (bulk)
  createManyGardes: async (gardes) => {
    const response = await api.post('/gardes/bulk', gardes);
    return response.data;
  },

  // 🔹 Mettre à jour une garde
  updateGarde: async (id, data) => {
    const response = await api.put(`/gardes/${id}`, data);
    return response.data;
  },

  // 🔹 Supprimer une garde
  deleteGarde: async (id) => {
    const response = await api.delete(`/gardes/${id}`);
    return response.data;
  },

  // 🔥 Garde du jour
  getTodayGarde: async () => {
    const response = await api.get('/gardes/today');
    return response.data;
  },

  // 🔥 Garde la plus proche
  getNearestGarde: async (lat, lng) => {
    const response = await api.get(`/gardes/nearest?lat=${lat}&lng=${lng}`);
    return response.data;
  },

  // 🔹 Gardes par région
  getGardesByRegion: async (regionId) => {
    const response = await api.get(`/gardes?regionId=${regionId}`);
    return response.data;
  },
  getGardesByRegionAndYear: async (regionId, year) => {
  const response = await api.get(
    `/gardes/region/${regionId}/year/${year}`
  );
  return response.data;
}
};

