import { create } from 'zustand';
import { applications } from '../api/endpoints.js';

export const useApplicationStore = create((set) => ({
  applications: [],
  isLoading: false,
  error: null,
  stats: null,

  fetchApplications: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await applications.getAll(params);
      set({ applications: response.data.data, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to fetch applications';
      set({ error: message, isLoading: false });
    }
  },

  createApplication: async (companyId, companyName, role) => {
    try {
      const response = await applications.create({
        companyId,
        companyName,
        role,
      });
      set((state) => ({
        applications: [response.data.data, ...state.applications],
      }));
      return { success: true, data: response.data.data };
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to create application';
      set({ error: message });
      return { success: false, message };
    }
  },

  updateApplication: async (id, updates) => {
    try {
      const response = await applications.update(id, updates);
      set((state) => ({
        applications: state.applications.map((app) =>
          app._id === id ? response.data.data : app
        ),
      }));
      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to update application';
      set({ error: message });
      return { success: false, message };
    }
  },

  deleteApplication: async (id) => {
    try {
      await applications.delete(id);
      set((state) => ({
        applications: state.applications.filter((app) => app._id !== id),
      }));
      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to delete application';
      set({ error: message });
      return { success: false, message };
    }
  },

  fetchStats: async () => {
    try {
      const response = await applications.getStats();
      set({ stats: response.data.data });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  },
}));
