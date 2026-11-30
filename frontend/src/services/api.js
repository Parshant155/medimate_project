import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('accessToken');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// On 401, try once to get a new access token with the refresh token
let refreshing = null;
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    const skip = original?.url?.includes('/auth/login') || original?.url?.includes('/auth/refresh');
    if (original && err.response?.status === 401 && !original._retry && !skip && localStorage.getItem('refreshToken')) {
      original._retry = true;
      try {
        refreshing =
          refreshing ||
          axios.post('/api/auth/refresh', { refreshToken: localStorage.getItem('refreshToken') }).finally(() => (refreshing = null));
        const { data } = await refreshing;
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        localStorage.clear();
        if (!['/', '/login', '/register'].includes(window.location.pathname)) {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(err);
  }
);

export const errMsg = (e) => e?.response?.data?.message || e?.message || 'Something went wrong';
export const unwrap = (promise) => promise.then((r) => r.data);

export default api;
