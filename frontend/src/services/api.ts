import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Axios instance yaratish
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ===============================
// VIDEOS API
// ===============================
export const videosAPI = {
  getAll: () => api.get('/api/videos'),
  getById: (id: string) => api.get(`/api/videos/${id}`),
  create: (data: any) => api.post('/api/videos', data),
  update: (id: string, data: any) => api.put(`/api/videos/${id}`, data),
  delete: (id: string) => api.delete(`/api/videos/${id}`),
};

// ===============================
// NEWS API
// ===============================
export const newsAPI = {
  getAll: (page?: number) => api.get('/api/news', { params: { page } }),
  getById: (id: string) => api.get(`/api/news/${id}`),
  create: (data: any) => api.post('/api/news', data),
  update: (id: string, data: any) => api.put(`/api/news/${id}`, data),
  delete: (id: string) => api.delete(`/api/news/${id}`),
};

// ===============================
// PLANS API
// ===============================
export const plansAPI = {
  getAll: (userId?: string) => api.get('/api/plans', { params: { userId } }),
  getById: (id: string) => api.get(`/api/plans/${id}`),
  create: (data: any) => api.post('/api/plans', data),
  update: (id: string, data: any) => api.put(`/api/plans/${id}`, data),
  delete: (id: string) => api.delete(`/api/plans/${id}`),
  
  // Tasks
  addTask: (planId: string, data: any) => api.post(`/api/plans/${planId}/tasks`, data),
  updateTask: (planId: string, taskId: string, data: any) =>
    api.patch(`/api/plans/${planId}/tasks/${taskId}`, data),
};

// ===============================
// CHAT API (GEMINI)
// ===============================
export const chatAPI = {
  createSession: (data: any) => api.post('/api/chat/session', data),
  getSessions: (userId: string) => api.get(`/api/chat/sessions/${userId}`),
  getSession: (id: string) => api.get(`/api/chat/session/${id}`),
  sendMessage: (data: any) => api.post('/api/chat/send', data),
};

// ===============================
// AUTH API
// ===============================
export const authAPI = {
  login: (data: any) => api.post('/api/login', data),
  register: (data: any) => api.post('/api/register', data),
};

export default api;