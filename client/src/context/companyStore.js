import { create } from 'zustand';
import { companies } from '../api/endpoints.js';

export const useCompanyStore = create((set) => ({
  companies: [],
  selectedCompany: null,
  isLoading: false,
  error: null,
  stats: null,

  fetchCompanies: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await companies.getAll(params);
      set({ companies: response.data.data, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to fetch companies';
      set({ error: message, isLoading: false });
    }
  },

  fetchCompanyById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await companies.getById(id);
      set({ selectedCompany: response.data.data, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to fetch company details';
      set({ error: message, isLoading: false });
    }
  },

  searchCompanies: async (query) => {
    set({ isLoading: true, error: null });
    try {
      const response = await companies.search(query);
      set({ companies: response.data.data, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message || 'Search failed';
      set({ error: message, isLoading: false });
    }
  },

  fetchStats: async () => {
    try {
      const response = await companies.getStats();
      set({ stats: response.data.data });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  },

  clearError: () => set({ error: null }),
}));
