import { api } from './fetchClient';

export const memberApi = {
  getAll: () => api.get('/members'),
  getActive: () => api.get('/members/active'),
  getById: (id) => api.get(`/members/${id}`),
  search: (query) => api.get(`/members/search?query=${query}`),
  create: (data) => api.post('/members', data),
  update: (id, data) => api.put(`/members/${id}`, data),
  deactivate: (id) => api.delete(`/members/${id}`),
  activate: (id) => api.put(`/members/${id}/activate`),
};

export const planApi = {
  getAll: () => api.get('/plans'),
  getActive: () => api.get('/plans/active'),
  getById: (id) => api.get(`/plans/${id}`),
  create: (data) => api.post('/plans', data),
  update: (id, data) => api.put(`/plans/${id}`, data),
  delete: (id) => api.delete(`/plans/${id}`),
};

export const trainerApi = {
  getAll: () => api.get('/trainers'),
  getById: (id) => api.get(`/trainers/${id}`),
  create: (data) => api.post('/trainers', data),
  update: (id, data) => api.put(`/trainers/${id}`, data),
  delete: (id) => api.delete(`/trainers/${id}`),
  assign: (data) => api.post('/trainers/assign', data),
  getMembers: (id) => api.get(`/trainers/${id}/members`),
};

export const renewalApi = {
  getAll: () => api.get('/renewals'),
  getExpiring: (days = 30) => api.get(`/renewals/expiring?days=${days}`),
  renew: (data) => api.post('/renewals', data),
  getHistory: (memberId) => api.get(`/renewals/${memberId}`),
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
};
