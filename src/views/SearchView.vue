<template>
  <div class="search-page">
    <AppHeader />
    <main class="search-page__main">
      <div class="search-page__container">
        <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'Поиск' }]" />
        <h1 class="text-h2 search-page__title">
          {{ q ? `Результаты: «${q}»` : 'Поиск' }}
        </h1>

        <!-- Персоны -->
        <section v-if="personsLoading || persons.length" class="search-page__persons">
          <h2 class="search-page__section-title">Персоны</h2>
          <div class="search-page__persons-list">
            <template v-if="personsLoading">
              <div v-for="n in 5" :key="n" class="search-page__person-skel" />
            </template>
            <PersonMiniCard
              v-else
              v-for="p in persons"
              :key="p.id"
              :to="`/persons/${p.id}`"
              :name="p.name"
              :role="p.originalName || null"
              :photo-url="p.photoUrl"
            />
          </div>
        </section>

        <!-- Фильмы и сериалы -->
        <section v-if="filmsLoading || films.length" class="search-page__films">
          <h2 v-if="persons.length" class="search-page__section-title">Фильмы и сериалы</h2>
          <FilmsGrid
            :films="films"
            :loading="filmsLoading"
            :has-more="hasMore"
            @load-more="loadMore"
          />
        </section>

        <!-- Ничего не найдено -->
        <div v-if="!filmsLoading && !personsLoading && q && !films.length && !persons.length" class="search-page__empty">
          <p>По запросу «{{ q }}» ничего не найдено</p>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { filmsApi } from '@/api/films'
import { personsApi } from '@/api/persons'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import FilmsGrid from '@/components/organisms/FilmsGrid.vue'
import PersonMiniCard from '@/components/molecules/PersonMiniCard.vue'

const route = useRoute()
const q = ref(route.query.q || '')

const films = ref([])
const page = ref(1)
const filmsLoading = ref(false)
const hasMore = ref(false)

const persons = ref([])
const personsLoading = ref(false)

async function search(reset = false) {
  if (!q.value) return
  if (reset) { page.value = 1; films.value = []; persons.value = [] }

  filmsLoading.value = true
  personsLoading.value = reset // персоны грузим только при новом запросе

  const [filmsRes, personsRes] = await Promise.allSettled([
    filmsApi.search(q.value, page.value),
    reset ? personsApi.search(q.value) : Promise.resolve(null),
  ])

  if (filmsRes.status === 'fulfilled' && filmsRes.value) {
    const data = filmsRes.value.data
    const items = data.data ?? data.items ?? []
    films.value = reset ? items : [...films.value, ...items]
    const meta = data.meta ?? {}
    hasMore.value = meta.page < meta.totalPages
  }

  if (reset && personsRes.status === 'fulfilled' && personsRes.value) {
    persons.value = personsRes.value.data?.items ?? []
  }

  filmsLoading.value = false
  personsLoading.value = false
}

async function loadMore() { page.value++; await search(false) }

onMounted(() => search(true))
watch(() => route.query.q, (val) => { q.value = val || ''; search(true) })
</script>

<style scoped>
.search-page { display: flex; flex-direction: column; min-height: 100dvh; }
.search-page__main { flex: 1; }
.search-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
}
.search-page__title { color: var(--color-text-primary); }

.search-page__section-title {
  font-family: var(--font-heading);
  font-size: var(--fs-xl);
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--sp-4);
}

/* Persons row */
.search-page__persons-list {
  display: flex;
  gap: var(--sp-6);
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: var(--sp-2);
}
.search-page__persons-list::-webkit-scrollbar { display: none; }

/* Person skeleton */
.search-page__person-skel {
  flex-shrink: 0;
  width: 6rem;
  height: 7.5rem;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Empty state */
.search-page__empty {
  color: var(--color-text-muted);
  font-size: var(--fs-lg);
  text-align: center;
  padding: var(--sp-16) 0;
}

@media (max-width: 768px) {
  .search-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); }
}
</style>
