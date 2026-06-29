import http from './http'

export const personsApi = {
  search: (name, page = 1) =>
    http.get('/persons/search', { params: { name, page } }),
  getById: (id) => http.get(`/persons/${id}`),
  getFilmography: (id, params) =>
    http.get(`/persons/${id}/filmography`, { params }),
}
