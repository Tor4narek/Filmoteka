import { defineStore, storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useAuthStore } from './auth'
import { usersApi } from '@/api/users'
import router from '@/router'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref(new Set())

  async function load() {
    const auth = useAuthStore()
    if (!auth.isAuthenticated || !auth.user?.id) { ids.value = new Set(); return }
    try {
      let page = 1, hasMore = true
      const all = new Set()
      while (hasMore) {
        const res = await usersApi.getFavorites(auth.user.id, { page, limit: 100 })
        const meta = res.data.meta || {}
        ;(res.data.data || []).forEach(f => all.add(String(f.id)))
        hasMore = meta.page < meta.totalPages
        page++
      }
      ids.value = all
    } catch {}
  }

  function isFavorite(filmId) {
    return ids.value.has(String(filmId))
  }

  async function toggle(filmId, currentPath) {
    const auth = useAuthStore()
    if (!auth.isAuthenticated) {
      router.push({ name: 'login', query: { redirect: currentPath || router.currentRoute.value.fullPath } })
      return
    }
    const id = String(filmId)
    if (ids.value.has(id)) {
      ids.value.delete(id)
      try { await usersApi.removeFavorite(filmId) }
      catch { ids.value.add(id) }
    } else {
      ids.value.add(id)
      try { await usersApi.addFavorite(filmId) }
      catch { ids.value.delete(id) }
    }
  }

  // Автозагрузка при изменении авторизации
  const auth = useAuthStore()
  const { isAuthenticated } = storeToRefs(auth)
  watch(isAuthenticated, (val) => {
    if (val) load()
    else ids.value = new Set()
  }, { immediate: true })

  return { ids, isFavorite, toggle, load }
})
