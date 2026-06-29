<template>
  <section class="hero" aria-label="Рекомендуемое" aria-roledescription="карусель">
    <!-- Slides -->
    <div class="hero__track" :style="{ transform: `translateX(-${current * 100}%)` }">
      <article
        v-for="(film, i) in slides"
        :key="film.id ?? i"
        class="hero__slide"
        :aria-hidden="i !== current"
        :inert="i !== current || undefined"
      >
        <div class="hero__bg">
          <img v-if="slideImage(film)" :src="slideImage(film)" alt="" class="hero__bg-img" />
        </div>
        <div class="hero__gradient" aria-hidden="true" />

        <div class="hero__container">
          <div class="hero__content">
            <div class="hero__head">
              <p class="hero__label">Сейчас на экране</p>
              <h2 class="hero__title" :class="titleSizeClass(film.title)">{{ film.title }}</h2>
            </div>

            <div class="hero__desc-buttons">
              <div class="hero__desc-wrap">
                <ul class="hero__params">
                  <li v-if="film.rating" class="hero__param hero__param--rating">★ {{ formatRating(film.rating) }}</li>
                  <li v-if="film.year" class="hero__param hero__param--detail">{{ film.year }}</li>
                  <li v-for="c in (film.countries || []).slice(0, 1)" :key="`c-${c}`" class="hero__param hero__param--detail">{{ c }}</li>
                  <li v-if="genreLine(film)" class="hero__param hero__param--detail">{{ genreLine(film) }}</li>
                  <li v-if="film.ageRating" class="hero__param hero__param--detail">{{ film.ageRating }}</li>
                  <li v-if="durationLabel(film)" class="hero__param">{{ durationLabel(film) }}</li>
                </ul>
                <p v-if="film.description" class="hero__description">{{ film.description }}</p>
              </div>

              <div class="hero__buttons">
                <AppButton
                  variant="primary"
                  tag="router-link"
                  :to="filmLink(film)"
                >
                  <template #icon>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                  </template>
                  Смотреть
                </AppButton>
                <AppButton variant="secondary" tag="router-link" :to="filmLink(film)" class="hero__btn-more">
                  Подробнее
                </AppButton>
                <AppButton
                  variant="like"
                  class="hero__btn-like"
                  :class="{ 'hero__btn-like--active': favStore.isFavorite(film.id) }"
                  @click="favStore.toggle(film.id)"
                >
                  <template #icon>
                    <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true"
                      :fill="favStore.isFavorite(film.id) ? '#e05a5a' : 'none'"
                      :stroke="favStore.isFavorite(film.id) ? '#e05a5a' : 'currentColor'"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </template>
                  <span class="hero__btn-like-label">В избранное</span>
                </AppButton>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>

    <!-- Pagination dots (bottom-right) -->
    <div v-if="slides.length > 1" class="hero__dots" role="tablist" aria-label="Слайды">
      <button
        v-for="(_, i) in slides"
        :key="`dot-${i}`"
        role="tab"
        :aria-selected="i === current"
        :aria-label="`Слайд ${i + 1}`"
        class="hero__dot"
        :class="{ 'hero__dot--active': i === current }"
        @click="goTo(i)"
      />
    </div>

    <!-- Skeleton (keeps the block visible while data loads) -->
    <div v-if="loading && !films.length" class="hero__skeleton" aria-hidden="true">
      <div class="hero__container">
        <div class="hero__content">
          <div class="hero__skel hero__skel--label" />
          <div class="hero__skel hero__skel--title" />
          <div class="hero__skel hero__skel--params" />
          <div class="hero__skel hero__skel--desc" />
          <div class="hero__skel-buttons">
            <div class="hero__skel hero__skel--btn" />
            <div class="hero__skel hero__skel--btn" />
            <div class="hero__skel hero__skel--btn" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import AppButton from '@/components/atoms/AppButton.vue'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps({
  films:   { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
})

const favStore = useFavoritesStore()

const current = ref(0)
let timer = null

const slides = computed(() => props.films)

function slideImage(film) {
  return (
    film.images?.[0]?.imageUrl ||
    film.images?.[0]?.previewUrl ||
    film.backdropUrl ||
    film.posterUrl ||
    null
  )
}
function filmLink(film) {
  return `/${film.type === 'serial' ? 'serials' : 'films'}/${film.id}`
}
function formatRating(r) {
  return Number(r).toFixed(1)
}
function genreLine(film) {
  if (!film.genres?.length) return null
  return film.genres.slice(0, 2).join(' · ')
}
function durationLabel(film) {
  if (film.type === 'serial') return film.seasons ? `${film.seasons} сезон${plural(film.seasons)}` : null
  if (!film.duration) return null
  const h = Math.floor(film.duration / 60)
  const m = film.duration % 60
  return h > 0 ? `${h} ч ${m} мин` : `${m} мин`
}
function plural(n) {
  const mod10 = n % 10, mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return ''
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'а'
  return 'ов'
}

function titleSizeClass(title) {
  if (!title) return ''
  if (title.length > 30) return 'hero__title--sm'
  if (title.length > 20) return 'hero__title--md'
  return ''
}

function next() {
  if (slides.value.length < 2) return
  current.value = (current.value + 1) % slides.value.length
}
function goTo(i) { current.value = i; resetTimer() }
function startTimer() { timer = setInterval(next, 6000) }
function resetTimer() { clearInterval(timer); startTimer() }

onMounted(startTimer)
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  min-height: clamp(30rem, 54vw, 51.25rem); /* 820px max */
}

.hero__track {
  display: flex;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero__slide {
  position: relative;
  flex: 0 0 100%;
  min-height: clamp(30rem, 54vw, 51.25rem);
  display: flex;
}

/* Background */
.hero__bg { position: absolute; inset: 0; overflow: hidden; }
.hero__bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
.hero__gradient {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(14,13,11,0.78) 0%, rgba(26,14,8,0.15) 40%, rgba(26,14,8,0.15) 70%, rgba(14,13,11,0.30) 100%),
    linear-gradient(0deg, var(--color-bg) 4.33%, rgba(26,14,8,0) 55.72%, var(--color-bg) 97.6%);
}

/* Layout */
.hero__container {
  position: relative;
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--page-padding-x);
  display: flex;
  align-items: center;
}
.hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--sp-16);
  max-width: 75rem; /* 1200px — заголовок может быть широким */
  width: 100%;
}

/* Заголовок занимает широкую зону (до 1200px) */
.hero__head { display: flex; flex-direction: column; gap: var(--sp-2); max-width: 75rem; }
.hero__label {
  font-family: var(--font-body);
  font-weight: var(--fw-semibold);
  font-size: 0.6875rem; /* 11px */
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.hero__title {
  font-family: var(--font-heading);
  font-weight: var(--fw-medium); /* Merriweather Medium 500 */
  font-size: clamp(2.5rem, 7vw, 6.5rem); /* up to 104px */
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

/* Нижний блок (параметры/описание/кнопки) остаётся узким — 720px по макету */
.hero__desc-buttons { display: flex; flex-direction: column; gap: clamp(var(--sp-6), 4vw, var(--sp-20)); max-width: 45rem; }
.hero__desc-wrap { display: flex; flex-direction: column; gap: var(--sp-2); }

/* Params line */
.hero__params {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-base);
  color: var(--color-text-muted);
}
.hero__param { display: flex; align-items: center; }
.hero__param:not(:last-child)::after {
  content: '·';
  margin-left: var(--sp-2);
  opacity: 0.55;
}
.hero__param--rating { color: var(--color-text-primary); font-weight: var(--fw-semibold); }

.hero__description {
  font-size: clamp(var(--fs-lg), 2vw, 1.5rem); /* up to 24px */
  line-height: 1.25; /* 30/24 */
  color: var(--color-text-secondary);
  max-width: 38rem; /* 608px */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.hero__buttons { display: flex; flex-wrap: wrap; gap: var(--sp-3); }

/* Dots bottom-right */
.hero__dots {
  position: absolute;
  bottom: var(--sp-8);
  right: clamp(var(--sp-4), 4vw, 3.5rem);
  display: flex;
  gap: var(--sp-2);
  z-index: 2;
}
.hero__dot {
  width: 0.5rem;
  height: 0.25rem;
  border-radius: var(--radius-sm);
  background: var(--color-border);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: width 0.3s, background 0.2s;
}
.hero__dot--active { width: 1.5rem; background: var(--color-text-primary); }

/* Skeleton */
.hero__skeleton { position: absolute; inset: 0; display: flex; align-items: center; background: var(--color-bg); }
.hero__skel {
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
.hero__content > .hero__skel--label { display: none; }
.hero__skel--label  { height: 0.75rem; width: 9rem; margin-bottom: var(--sp-4); }
.hero__skel--title  { height: clamp(3rem, 7vw, 6rem); width: min(90%, 36rem); margin-bottom: var(--sp-8); }
.hero__skel--params { height: 1rem; width: 20rem; max-width: 70%; margin-bottom: var(--sp-3); }
.hero__skel--desc   { height: 3rem; width: min(90%, 34rem); margin-bottom: var(--sp-8); }
.hero__skel-buttons { display: flex; gap: var(--sp-3); }
.hero__skel--btn    { height: var(--btn-height); width: 10rem; border-radius: var(--radius-md); }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@media (max-width: 768px) {
  .hero, .hero__slide { min-height: 80svh; max-height: 90svh; }

  /* контент смещён к низу */
  .hero__container { align-items: flex-end; padding-bottom: 4rem; }
  .hero__content { gap: var(--sp-5); max-width: 100%; }
  .hero__head { max-width: 100%; }

  /* заголовок 44px, не больше 2 строк */
  .hero__title {
    font-size: 2.75rem;
    letter-spacing: -0.02em;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .hero__title--md { font-size: 2.25rem; }
  .hero__title--sm { font-size: 1.75rem; }

  /* только рейтинг + длительность */
  .hero__param--detail { display: none; }

  /* описание: 20px, line-height 26px */
  .hero__description {
    font-size: 1.25rem;
    line-height: 1.3;
    max-width: 100%;
  }

  .hero__desc-buttons { max-width: 100%; gap: var(--sp-5); }

  /* кнопки */
  .hero__btn-more { display: none; }
  .hero__btn-like-label { display: none; }
  .hero__btn-like :deep(.app-btn__label) { display: none; }
  .hero__btn-like {
    width: 3.25rem !important;
    height: 3.25rem !important;
    min-width: 3.25rem !important;
    padding: 0 !important;
    border-radius: var(--radius-md) !important;
    justify-content: center;
    flex-shrink: 0;
  }

  .hero__dots { left: 50%; right: auto; transform: translateX(-50%); bottom: var(--sp-6); }
}
</style>
