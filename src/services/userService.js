import api from './api';

export const userService = {
  getAllUsers: async () => {
    const response = await api.get('/utilisateurs');
    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(`/utilisateurs/${id}`);
    return response.data;
  },

  createUser: async (userData) => {
    const response = await api.post('/utilisateurs', userData);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await api.put(`/utilisateurs/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/utilisateurs/${id}`);
    return response.data;
  }
};