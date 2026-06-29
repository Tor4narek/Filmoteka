<template>
  <div class="film-page">
    <AppHeader />
    <main>
      <div v-if="loading" class="film-page__loading" aria-live="polite" aria-label="Загрузка...">
        <div class="film-page__skeleton-header" aria-hidden="true" />
      </div>
      <template v-else-if="film">
        <AppBreadcrumbs
          :items="breadcrumbs"
          class="film-page__breadcrumbs"
        />
        <FilmHeaderBlock
          :film="film"
          :is-favorite="isFavorite"
          @toggle-favorite="toggleFavorite"
          @trailer="onTrailer"
          @watch="onWatch"
        />
        <div class="film-page__body">
          <!-- Tabs (только для сериалов) -->
          <SwitchTabs
            v-if="props.type === 'serial'"
            v-model="activeTab"
            :tabs="[
              { label: 'О сериале', value: 'about' },
              { label: 'Сезоны и серии', value: 'episodes' },
            ]"
            class="film-page__tabs"
          />

          <!-- О фильме / О сериале -->
          <AboutSection
            v-show="activeTab === 'about'"
            :description="film.description"
            :heading="aboutHeading"
            :details="details"
          />

          <!-- Сезоны и серии -->
          <section v-if="props.type === 'serial' && activeTab === 'episodes'" class="seasons">
            <div class="seasons__header">
              <h2 class="seasons__title">Сезон</h2>
              <div class="seasons__selector-wrap">
                <select
                  v-model="selectedSeason"
                  class="seasons__select"
                  :disabled="!seasons.length"
                  @change="loadEpisodes"
                >
                  <option
                    v-for="s in seasons"
                    :key="s.number"
                    :value="s.number"
                  >Сезон {{ s.number }}</option>
                </select>
                <svg class="seasons__chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>

            <div v-if="episodesLoading" class="seasons__scroll">
              <div v-for="n in 4" :key="n" class="seasons__skel" />
            </div>

            <div v-else-if="episodes.length" class="seasons__scroll">
              <EpisodeCard
                v-for="ep in episodes"
                :key="ep.number"
                :to="episodeLink(ep)"
                :number="ep.number"
                :title="ep.title"
                :description="ep.synopsis"
              />
            </div>

            <p v-else class="seasons__empty">Серии не найдены</p>
          </section>

          <CastSlider
            v-if="film.cast?.length"
            :cast="film.cast"
            title="В главных ролях"
          />
          <FilmsSlider
            v-if="similar.length"
            :films="similar"
            title="Похожие фильмы"
            size="small"
          />
          <CommentsSection
            :comments="comments"
            :has-more="commentsHasMore"
            :submitting="commentSubmitting"
            @submit="submitComment"
            @delete="deleteComment"
            @load-more="loadMoreComments"
          />
        </div>
      </template>
      <p v-else class="film-page__error">Фильм не найден</p>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { filmsApi } from '@/api/films'
import { usersApi } from '@/api/users'
import { useAuthStore } from '@/stores/auth'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import FilmHeaderBlock from '@/components/organisms/FilmHeaderBlock.vue'
import AboutSection from '@/components/organisms/AboutSection.vue'
import CastSlider from '@/components/organisms/CastSlider.vue'
import FilmsSlider from '@/components/organisms/FilmsSlider.vue'
import CommentsSection from '@/components/organisms/CommentsSection.vue'
import SwitchTabs from '@/components/molecules/SwitchTabs.vue'
import EpisodeCard from '@/components/molecules/EpisodeCard.vue'

const props = defineProps({
  id:   { type: String, required: true },
  type: { type: String, default: 'film' },
})

const auth = useAuthStore()
const router = useRouter()
const film = ref(null)
const similar = ref([])
const comments = ref([])
const commentsPage = ref(1)
const commentsHasMore = ref(false)
const commentSubmitting = ref(false)
const loading = ref(true)
const isFavorite = ref(false)
const isWatchlisted = ref(false)

const activeTab = ref('about')
const seasons = ref([])
const selectedSeason = ref(1)
const episodes = ref([])
const episodesLoading = ref(false)

const breadcrumbs = computed(() => [
  { label: 'Главная', to: '/' },
  { label: props.type === 'serial' ? 'Сериалы' : 'Фильмы', to: props.type === 'serial' ? '/serials' : '/films' },
  { label: film.value?.title || '...' },
])

const details = computed(() => {
  const f = film.value
  if (!f) return []
  const d = []
  if (f.year) d.push({ label: 'Год', value: f.year })
  if (f.countries?.length) d.push({ label: 'Страна', value: f.countries.join(', ') })
  if (f.genres?.length) d.push({ label: 'Жанр', value: f.genres.join(', ') })
  if (f.type === 'serial' && f.seasons) {
    d.push({ label: 'Сезонов', value: f.seasons })
  } else if (f.duration) {
    const h = Math.floor(f.duration / 60)
    const m = f.duration % 60
    d.push({ label: 'Длительность', value: h > 0 ? `${h} ч ${m} мин` : `${m} мин` })
  }
  if (f.director?.name) {
    d.push({ label: 'Режиссер', links: [{ id: f.director.id, label: f.director.name, to: `/persons/${f.director.id}` }] })
  }
  if (f.ageRating) d.push({ label: 'Возраст', value: f.ageRating })
  if (f.quality) d.push({ label: 'Качество', value: f.quality })
  if (f.audio) d.push({ label: 'Звук', value: f.audio })
  if (f.subtitles) d.push({ label: 'Субтитры', value: f.subtitles })
  return d
})

const aboutHeading = computed(() => (props.type === 'serial' ? 'О сериале' : 'О фильме'))

async function load() {
  loading.value = true
  const [filmRes, simRes, comRes] = await Promise.all([
    filmsApi.getById(props.id),
    filmsApi.getSimilar(props.id).catch(() => ({ data: [] })),
    filmsApi.getComments(props.id, 1).catch(() => ({ data: { data: [], meta: {} } })),
  ])
  film.value = filmRes.data
  similar.value = simRes.data
  comments.value = comRes.data.data
  commentsHasMore.value = comRes.data.meta.page < comRes.data.meta.totalPages
  loading.value = false
}

async function loadMoreComments() {
  commentsPage.value++
  const res = await filmsApi.getComments(props.id, commentsPage.value)
  comments.value.push(...res.data.data)
  commentsHasMore.value = res.data.meta.page < res.data.meta.totalPages
}

async function submitComment(text) {
  commentSubmitting.value = true
  const res = await filmsApi.addComment(props.id, text)
  comments.value.unshift(res.data)
  commentSubmitting.value = false
}

async function deleteComment(commentId) {
  await filmsApi.deleteComment(props.id, commentId)
  comments.value = comments.value.filter((c) => c.id !== commentId)
}

async function toggleFavorite() {
  if (!auth.isAuthenticated) return
  if (isFavorite.value) {
    await usersApi.removeFavorite(props.id)
    isFavorite.value = false
  } else {
    await usersApi.addFavorite(props.id)
    isFavorite.value = true
  }
}

async function toggleWatchlist() {
  if (!auth.isAuthenticated) return
  if (isWatchlisted.value) {
    await usersApi.removeWatchlist(props.id)
    isWatchlisted.value = false
  } else {
    await usersApi.addWatchlist(props.id)
    isWatchlisted.value = true
  }
}

function onWatch() {
  const routeName = props.type === 'serial' ? 'serial-player' : 'film-player'
  router.push({ name: routeName, params: { id: props.id } })
}

function onTrailer() {
  // будет открытие трейлера
}

async function loadSeasons() {
  if (props.type !== 'serial') return
  const res = await filmsApi.getSeasons(props.id).catch(() => null)
  seasons.value = res?.data?.items ?? []
  if (seasons.value.length) {
    selectedSeason.value = seasons.value[0].number
    await loadEpisodes()
  }
}

async function loadEpisodes() {
  episodesLoading.value = true
  const res = await filmsApi.getEpisodes(props.id, selectedSeason.value).catch(() => null)
  episodes.value = res?.data?.episodes ?? []
  episodesLoading.value = false
}

function episodeLink(ep) {
  return { name: 'serial-player', params: { id: props.id }, query: { season: selectedSeason.value, episode: ep.number } }
}

onMounted(async () => {
  await load()
  await loadSeasons()
})
watch(() => props.id, async () => {
  await load()
  await loadSeasons()
})
watch(activeTab, (tab) => {
  if (tab === 'episodes' && !episodes.value.length && !episodesLoading.value) loadEpisodes()
})
</script>

<style scoped>
.film-page { display: flex; flex-direction: column; min-height: 100dvh; }

.film-page__breadcrumbs {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-5) var(--page-padding-x);
}

.film-page__body {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-10) var(--page-padding-x);
  display: flex;
  flex-direction: column;
  gap: var(--sp-12);
}

.film-page__loading {
  min-height: 29.3125rem;
}
.film-page__skeleton-header {
  height: 29.3125rem;
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.film-page__error {
  text-align: center;
  color: var(--color-text-secondary);
  padding: var(--sp-20);
}

.film-page__tabs { max-width: 22rem; }

/* ── Seasons section ── */
.seasons { display: flex; flex-direction: column; gap: var(--sp-5); }

.seasons__header {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
}

.seasons__title {
  font-family: var(--font-heading);
  font-weight: var(--fw-semibold);
  font-size: var(--fs-xl);
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
}

.seasons__selector-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.seasons__select {
  appearance: none;
  background: rgba(244, 236, 220, 0.06);
  border: none;
  border-radius: var(--radius-md);
  height: 2.375rem; /* 38px */
  padding: 0 2rem 0 0.875rem;
  font-family: var(--font-body);
  font-size: 0.8125rem; /* 13px */
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  cursor: pointer;
}
.seasons__select:focus { outline: 2px solid var(--color-accent); outline-offset: 2px; }

.seasons__chevron {
  position: absolute;
  right: 0.625rem;
  pointer-events: none;
  color: var(--color-text-secondary);
}

.seasons__scroll {
  display: flex;
  gap: var(--sp-5);
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: var(--sp-2);
}
.seasons__scroll::-webkit-scrollbar { display: none; }

.seasons__skel {
  flex-shrink: 0;
  width: 18.75rem;
  height: 12.875rem;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.seasons__empty {
  color: var(--color-text-muted);
  font-size: var(--fs-base);
}

@media (max-width: 768px) {
  .film-page__breadcrumbs { padding: var(--sp-4) var(--page-padding-x-sm); }
  .film-page__body { padding: var(--sp-8) var(--page-padding-x-sm); gap: var(--sp-8); }
  .film-page__tabs { max-width: 100%; }
}
</style>
