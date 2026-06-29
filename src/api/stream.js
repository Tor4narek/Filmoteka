const PLAYER_BASE = import.meta.env.VITE_PLAYER_BASE_URL || 'https://ddbb.lol'
const M3U8_RE = /https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*/gi
const PLAYERS = ['Alloha', 'Collaps', 'Turbo', 'Veoveo']

/**
 * URL страницы с плеером.
 * @param {string|number} id
 * @param {'film'|'serial'} type
 */
export function playerUrl(id, type = 'film') {
  const segment = type === 'serial' ? 'series' : 'film'
  return `${PLAYER_BASE}/${segment}/${id}`
}

/**
 * Быстрый вариант: один запрос, ищет m3u8 в HTML страницы плеера.
 * @param {string|number} id
 * @param {'film'|'serial'} type
 */
export async function extractStreamFast(id, type = 'film') {
  try {
    const res = await fetch(playerUrl(id, type), {
      credentials: 'omit',
      headers: { 'Accept': 'text/html' },
    })
    if (!res.ok) return []
    const html = await res.text()
    const found = html.match(M3U8_RE) || []
    return [...new Set(found)]
  } catch {
    return []
  }
}

/**
 * Полный перебор плееров (Alloha / Collaps / Turbo / Veoveo).
 * Адаптация браузерного скрипта под fetch API.
 * Требует Access-Control-Allow-Origin: * на сервере.
 *
 * @param {string|number} id
 * @param {'film'|'serial'} type
 */
export async function extractStreams(id, type = 'film') {
  const links = new Set()
  const base = playerUrl(id, type)

  for (const player of PLAYERS) {
    const url = `${base}?player=${player}`
    try {
      const res = await fetch(url, {
        credentials: 'omit',
        headers: { 'Accept': 'text/html' },
      })
      if (!res.ok) continue
      const html = await res.text()
      ;(html.match(M3U8_RE) || []).forEach(u => links.add(u))
    } catch {
      // CORS заблокировал этот плеер — пропускаем
    }
    await new Promise(r => setTimeout(r, 300))
  }

  return [...links]
}
