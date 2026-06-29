import http from './http'

export const usersApi = {
  getById:        (id) => http.get(`/users/${id}`),
  update:         (id, data) => http.put(`/users/${id}`, data),
  updateAvatar:   (id, file) => {
    const form = new FormData()
    form.append('file', file)
    return http.put(`/users/${id}/avatar`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  getWatchlist:   (id, params) => http.get(`/users/${id}/watchlist`, { params }),
  addWatchlist:   (filmId) => http.post(`/users/watchlist/${filmId}`),
  removeWatchlist:(filmId) => http.delete(`/users/watchlist/${filmId}`),
  getFavorites:   (id, params) => http.get(`/users/${id}/favorites`, { params }),
  addFavorite:    (filmId) => http.post(`/users/favorites/${filmId}`),
  removeFavorite: (filmId) => http.delete(`/users/favorites/${filmId}`),
  getHistory:     (id, params) => http.get(`/users/${id}/history`, { params }),
  addHistory:     (filmId) => http.post(`/users/history/${filmId}`),
  removeHistory:  (filmId) => http.delete(`/users/history/${filmId}`),
  clearHistory:   () => http.delete('/users/history'),
}
