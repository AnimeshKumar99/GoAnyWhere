import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('ga_token');
  if (stored) config.headers.Authorization = `Bearer ${stored}`;
  return config;
});

// Auto-handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ga_token');
      localStorage.removeItem('ga_user');
      window.location.href = '/auth';
    }
    return Promise.reject(err);
  }
);

export default api;
