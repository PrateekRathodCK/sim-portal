import apiClient from './apiClient.js';

// Auth APIs
export const auth = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.patch('/auth/profile', data),
};

// Company APIs
export const companies = {
  getAll: (params) => apiClient.get('/companies', { params }),
  getById: (id) => apiClient.get(`/companies/${id}`),
  search: (query) => apiClient.get('/companies/search', { params: { q: query } }),
  getStats: () => apiClient.get('/companies/stats'),
};

// Application APIs
export const applications = {
  create: (data) => apiClient.post('/applications', data),
  getAll: (params) => apiClient.get('/applications', { params }),
  update: (id, data) => apiClient.patch(`/applications/${id}`, data),
  delete: (id) => apiClient.delete(`/applications/${id}`),
  getStats: () => apiClient.get('/applications/stats'),
};

// AI Coach APIs
export const coach = {
  generateStudyPlan: (data) => apiClient.post('/coach/study-plan', data),
  generateInterviewPrep: (data) => apiClient.post('/coach/interview-prep', data),
};
