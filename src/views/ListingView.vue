<template>
  <div class="listing-page">
    <AppHeader />
    <main class="listing-page__main">
      <div class="listing-page__container">
        <div class="listing-page__top">
          <AppBreadcrumbs :items="breadcrumbs" />
          <div class="listing-page__top-row">
            <h1 class="text-h2">{{ title }}</h1>
            <button
              type="button"
              class="listing-page__filter-btn"
              aria-label="Открыть фильтры"
              @click="mobileFilterOpen = true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M3 6h18M7 12h10M11 18h2"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="listing-page__layout">
          <FilterAside
            v-model="filters"
            :genres="genres"
            :countries="countries"
            :quality-options="qualityOptions"
            :mobile-open="mobileFilterOpen"
            @apply="applyFilters"
            @close-mobile="mobileFilterOpen = false"
          />
          <FilmsGrid
            :films="films"
            :loading="loading"
            :has-more="hasMore"
            @load-more="loadMore"
          />
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { filmsApi } from '@/api/films'
import { metaApi } from '@/api/meta'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import FilterAside from '@/components/organisms/FilterAside.vue'
import FilmsGrid from '@/components/organisms/FilmsGrid.vue'

const props = defineProps({
  type: { type: String, default: 'film' },
})

const titles = { film: 'Фильмы', serial: 'Сериалы', cartoon: 'Мультфильмы' }
const title = computed(() => titles[props.type] || 'Каталог')
const breadcrumbs = computed(() => [{ label: 'Главная', to: '/' }, { label: title.value }])

const collectionTypes = {
  film:    'TOP_250_MOVIES',
  serial:  'TOP_250_TV_SHOWS',
  cartoon: 'KIDS_ANIMATION_THEME',
}

const films = ref([])
const genres = ref([])
const countries = ref([])
const qualityOptions = ref([])
const filters = ref({})
const page = ref(1)
const loading = ref(true)
const hasMore = ref(false)
const mobileFilterOpen = ref(false)

function extractItems(data) {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray(data.items)) return data.items
  if (Array.isArray(data.data)) return data.data
  return []
}

function cleanFilters(f) {
  const out = {}
  for (const [k, v] of Object.entries(f)) {
    if (v === null || v === undefined) continue
    if (Array.isArray(v) && v.length === 0) continue
    out[k] = v
  }
  return out
}

async function fetchFilms(reset = false) {
  if (reset) { page.value = 1; films.value = [] }
  loading.value = true
  const res = await filmsApi.getCollection({
    type: collectionTypes[props.type],
    ...cleanFilters(filters.value),
    page: page.value,
  }).catch(() => null)
  if (res) {
    const items = extractItems(res.data)
    films.value = reset ? items : [...films.value, ...items]
    const meta = res.data?.meta ?? {}
    hasMore.value = (meta.page ?? page.value) < (meta.totalPages ?? page.value)
  }
  loading.value = false
}

function applyFilters() { fetchFilms(true) }
async function loadMore() { page.value++; await fetchFilms(false) }

onMounted(async () => {
  const [g, c, q] = await Promise.all([
    metaApi.getGenres().catch(() => ({ data: [] })),
    metaApi.getCountries().catch(() => ({ data: [] })),
    metaApi.getQualityOptions().catch(() => ({ data: [] })),
  ])
  genres.value = g.data
  countries.value = c.data
  qualityOptions.value = q.data
  fetchFilms(true)
})

watch(() => props.type, () => fetchFilms(true))
</script>

<style scoped>
.listing-page { display: flex; flex-direction: column; min-height: 100dvh; }
.listing-page__main { flex: 1; }

.listing-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
}

.listing-page__top {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.listing-page__top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.listing-page__filter-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-pill);
  background: var(--color-surface-glass);
  border: none;
  cursor: pointer;
  color: var(--color-text-primary);
}

.listing-page__layout {
  display: flex;
  gap: var(--sp-8);
  align-items: flex-start;
}

@media (max-width: 768px) {
  .listing-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); }
  .listing-page__filter-btn { display: flex; }
}
</style>
