import { api } from './api';

export const usersService = {
  getCurrent: () => api.get('/users'),
  updateUsername: (username) => api.patch('/users', { username }),
  remove: () => api.delete('/users'),
};
