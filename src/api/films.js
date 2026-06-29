import http from './http'

export const filmsApi = {
  getList: (params) => http.get('/films', { params }),
  getCollection: (params) => http.get('/films/collections', { params }),
  getFeatured: () => http.get('/films/featured'),
  getSliders: () => http.get('/films/sliders'),
  search: (q, page = 1, limit = 20) =>
    http.get('/films/search', { params: { q, page, limit } }),
  getById: (id) => http.get(`/films/${id}`),
  getSimilar: (id, limit = 10) =>
    http.get(`/films/${id}/similar`, { params: { limit } }),
  getComments: (id, page = 1, limit = 20) =>
    http.get(`/films/${id}/comments`, { params: { page, limit } }),
  addComment: (id, text) =>
    http.post(`/films/${id}/comments`, { text }),
  deleteComment: (id, commentId) =>
    http.delete(`/films/${id}/comments/${commentId}`),
  extractVideo: (iframeUrl) =>
    http.get('/video/extract', { params: { iframeUrl } }),
  getSeasons: (id) => http.get(`/films/${id}/seasons`),
  getEpisodes: (id, season) => http.get(`/films/${id}/seasons/${season}/episodes`),
}
