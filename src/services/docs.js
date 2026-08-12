import { api } from './api';

function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export const docsService = {
  // ASSUMPTION (contract Issue F): sort values are passed through exactly as
  // written in API.md ("Date asc" / "Date desc") — confirm the real accepted
  // values once known; this is the one place that needs updating if wrong.
  list: ({ q, filter, sort, page, limit } = {}) =>
    api.get(`/docs${buildQuery({ q, filter, sort, page, limit })}`),
  get: (id) => api.get(`/docs/${id}`),
  create: (doc) => api.post('/docs', doc), // { title, desc, tags }
  update: (id, doc) => api.patch(`/docs/${id}`, doc),
  remove: (id) => api.delete(`/docs/${id}`),
};
