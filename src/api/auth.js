import http from './http'

export const authApi = {
  register: (data) => http.post('/auth/register', data),
  login:    (data) => http.post('/auth/login', data),
  logout:   (refreshToken) => http.post('/auth/logout', { refreshToken }),
  refresh:  (refreshToken) => http.post('/auth/refresh', { refreshToken }),
  me:       () => http.get('/auth/me'),
}
