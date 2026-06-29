import http from './http'

export const metaApi = {
  getGenres:        () => http.get('/meta/genres'),
  getCountries:     () => http.get('/meta/countries'),
  getQualityOptions:() => http.get('/meta/quality-options'),
}
