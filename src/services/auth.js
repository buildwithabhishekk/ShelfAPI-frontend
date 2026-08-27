import { api } from './api';

// Thin wrappers, no state and no side effects beyond the HTTP call itself —
// turning a result into app state is AuthContext's job, not this file's.
export const authService = {
  signup: (email, password, name) => api.post('/api/auth/signup', { email, password, name }),
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  logout: () => api.post('/api/auth/logout'),
  logoutAll: () => api.post('/api/auth/logout-all'),
  // Exposed for completeness / symmetry with the contract — nothing calls
  // this directly today. api.js already runs the refresh flow itself on
  // any 401, so a component should never need to trigger this by hand.
  refresh: () => api.post('/api/auth/refresh'),
};

const NO_REFRESH_PATHS = [
  "/api/auth/login",
  "/api/auth/signup",
  "/api/auth/refresh",
];