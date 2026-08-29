import { api } from './api';

export const usersService = {
  getCurrent: () => api.get('/api/users/me'),
  updateUsername: (username) => api.patch('/api/users', { username }),
  remove: () => api.delete('/api/users'),
};
