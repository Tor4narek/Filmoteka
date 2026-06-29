import http from './http'

export const supportApi = {
  send: (data) => http.post('/support', data),
}
