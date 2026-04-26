import api from './api';

export const pharmacieService = {
  // 🔹 Récupérer toutes les pharmacies
  getAllPharmacies: async () => {
    const response = await api.get('/pharmacies');
    return response.data;
  },

  // 🔹 Récupérer une pharmacie par ID
  getPharmacieById: async (id) => {
    const response = await api.get(`/pharmacies/${id}`);
    return response.data;
  },

  // 🔹 Créer une pharmacie (avec image)
  createPharmacie: async (data) => {
    const formData = new FormData();

    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });

    const response = await api.post('/pharmacies', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  },

  // 🔹 Mettre à jour une pharmacie
  updatePharmacie: async (id, data) => {
    const formData = new FormData();

    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });

    const response = await api.put(`/pharmacies/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  },

  // 🔹 Supprimer une pharmacie
  deletePharmacie: async (id) => {
    const response = await api.delete(`/pharmacies/${id}`);
    return response.data;
  },

  // 🔥 Pharmacie de garde aujourd’hui
  getTodayGarde: async () => {
    const response = await api.get('/gardes/today');
    return response.data;
  },

  // 🔥 Pharmacie de garde la plus proche
  getNearestGarde: async (lat, lng) => {
    const response = await api.get(`/gardes/nearest?lat=${lat}&lng=${lng}`);
    return response.data;
  },
  // 🔹 Récupérer les pharmacies par région
  getPharmaciesByRegion: async (regionId) => {
  const response = await api.get(`/pharmacies/region/${regionId}`);
  return response.data;
}
};