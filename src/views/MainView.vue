<template>
  <div class="main-page">
    <AppHeader transparent />

    <!-- Hero carousel — 5 фильмов с горизонтальными фото -->
    <HeroSlider :films="heroFilms" :loading="heroLoading" />

    <main class="main-page__main">
      <div class="main-page__container">
        <!-- 1. Популярное — landscape "continue" -->
        <FilmsSlider
          v-if="popularLoading || popular.length"
          :films="popular"
          title="Популярное"
          size="medium"
          :loading="popularLoading"
          :skeleton-count="4"
        />

        <!-- 2. Мультфильмы — постеры -->
        <FilmsSlider
          v-if="cartoonsLoading || cartoons.length"
          :films="cartoons"
          title="Мультфильмы"
          size="small"
          :loading="cartoonsLoading"
        />

        <!-- 3. Лучшие фильмы — landscape "feature" с горизонтальными фото -->
        <FilmsSlider
          v-if="topFilmsLoading || topFilms.length"
          :films="topFilms"
          title="Лучшие фильмы"
          size="big"
          :loading="topFilmsLoading"
          :skeleton-count="3"
        />

        <!-- 4. Лучшие сериалы — постеры -->
        <FilmsSlider
          v-if="topSerialsLoading || topSerials.length"
          :films="topSerials"
          title="Лучшие сериалы"
          size="small"
          :loading="topSerialsLoading"
        />

        <!-- 5. Ожидаемые — постеры -->
        <FilmsSlider
          v-if="awaitedLoading || awaited.length"
          :films="awaited"
          title="Ожидаемые"
          size="small"
          :loading="awaitedLoading"
        />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { filmsApi } from '@/api/films'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import HeroSlider from '@/components/organisms/HeroSlider.vue'
import FilmsSlider from '@/components/organisms/FilmsSlider.vue'

/* ── helpers ── */
function extractItems(res) {
  const d = res?.data
  if (!d) return []
  if (Array.isArray(d)) return d
  if (Array.isArray(d.items)) return d.items
  if (Array.isArray(d.data)) return d.data
  return []
}

/* ── state ── */
const heroFilms = ref([])
const heroLoading = ref(true)

const popular = ref([])
const popularLoading = ref(true)

const cartoons = ref([])
const cartoonsLoading = ref(true)

const topFilms = ref([])
const topFilmsLoading = ref(true)

const topSerials = ref([])
const topSerialsLoading = ref(true)

const awaited = ref([])
const awaitedLoading = ref(true)

/* Hero берёт первую непустую коллекцию (по приоритету). */
function maybeSetHero(items) {
  if (!heroFilms.value.length && items.length) {
    heroFilms.value = items.slice(0, 5)
    heroLoading.value = false
    enrichHeroDescriptions()
  }
}

/* Догружаем description для hero-фильмов — коллекции его не возвращают */
async function enrichHeroDescriptions() {
  const results = await Promise.allSettled(
    heroFilms.value.map(f => filmsApi.getById(f.id))
  )
  heroFilms.value = heroFilms.value.map((f, i) => {
    const r = results[i]
    if (r.status === 'fulfilled') {
      return { ...f, description: r.value.data?.description ?? f.description ?? null }
    }
    return f
  })
}

/* Универсальный загрузчик коллекции */
function loadCollection(type, target, loadingRef, { hero = false } = {}) {
  return filmsApi.getCollection({ type, page: 1 })
    .then((r) => {
      const items = extractItems(r)
      target.value = items
      if (hero) maybeSetHero(items)
    })
    .catch(() => {})
    .finally(() => { loadingRef.value = false })
}

onMounted(async () => {
  /* Порядок hero-приоритета: популярное → лучшие фильмы → сериалы.
     Какая первой вернёт данные — та и наполнит hero. */
  await Promise.allSettled([
    loadCollection('TOP_100_POPULAR_FILMS', popular,    popularLoading,    { hero: true }),
    loadCollection('TOP_250_MOVIES',        topFilms,   topFilmsLoading,   { hero: true }),
    loadCollection('TOP_250_TV_SHOWS',      topSerials, topSerialsLoading, { hero: true }),
    loadCollection('KIDS_ANIMATION_THEME',  cartoons,   cartoonsLoading),
    loadCollection('TOP_AWAIT_FILMS',       awaited,    awaitedLoading),
  ])
  /* Все коллекции отработали — снимаем скелетон hero в любом случае */
  heroLoading.value = false
})
</script>

<style scoped>
.main-page { display: flex; flex-direction: column; min-height: 100dvh; }
.main-page__main { flex: 1; }
.main-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-10) var(--page-padding-x);
  display: flex;
  flex-direction: column;
  gap: var(--sp-12);
}

@media (max-width: 768px) {
  .main-page__container { padding: var(--sp-8) var(--page-padding-x-sm); gap: var(--sp-8); }
}
</style>
