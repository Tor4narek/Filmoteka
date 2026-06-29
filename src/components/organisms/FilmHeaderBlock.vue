<template>
  <section class="fh" :aria-label="film.title">
    <div class="fh__inner">
      <!-- Poster (desktop only) -->
      <div class="fh__poster">
        <div class="fh__poster-glow" aria-hidden="true" />
        <img
          :src="film.posterUrl || '/placeholder-poster.svg'"
          :alt="`Постер: ${film.title}`"
          class="fh__poster-img"
        />
      </div>

      <!-- Background image (mobile hero) -->
      <div v-if="bgImage" class="fh__mobile-img" aria-hidden="true">
        <img :src="bgImage" alt="" />
      </div>

      <!-- Info card -->
      <div class="fh__card">
        <div
          v-if="bgImage"
          class="fh__card-bg"
          :style="{ backgroundImage: `url(${bgImage})` }"
          aria-hidden="true"
        />
        <div class="fh__card-overlay" aria-hidden="true" />

        <div class="fh__content">
          <p class="fh__label">Сейчас на экране</p>
          <h1 class="fh__title">{{ film.title }}</h1>

          <div class="fh__stars-block">
            <div class="fh__stars">
              <span class="fh__rating">★ {{ formatRating(film.rating) }}</span>
              <span v-if="votes" class="fh__votes">({{ votes }} оценок)</span>
            </div>

            <ul class="fh__params">
              <li v-if="film.year" class="fh__param fh__param--meta">{{ film.year }}</li>
              <li v-for="c in film.countries || []" :key="`c-${c}`" class="fh__param fh__param--meta">{{ c }}</li>
              <li v-if="genresLine" class="fh__param fh__param--meta">{{ genresLine }}</li>
              <li v-if="film.ageRating" class="fh__param fh__param--meta">{{ film.ageRating }}</li>
              <li v-if="film.type === 'serial' && film.seasons" class="fh__param">{{ film.seasons }} сез.</li>
              <li v-else-if="film.duration" class="fh__param">{{ formatDuration(film.duration) }}</li>
            </ul>

            <p v-if="film.description" class="fh__desc">{{ film.description }}</p>
          </div>

          <div class="fh__actions">
            <AppButton variant="primary" @click="$emit('watch')">
              <template #icon>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </template>
              Смотреть
            </AppButton>
            <AppButton variant="secondary" class="fh__btn-trailer" @click="$emit('trailer')">
              Трейлер
            </AppButton>
            <AppButton
              variant="like"
              :class="{ 'is-active': isFavorite }"
              :aria-pressed="isFavorite"
              :aria-label="isFavorite ? 'Убрать из избранного' : 'В избранное'"
              @click="$emit('toggle-favorite')"
            >
              <template #icon>
                <svg width="17" height="17" viewBox="0 0 24 24" :fill="isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </template>
              <span class="fh__like-label">{{ isFavorite ? 'В избранном' : 'В избранное' }}</span>
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({
  film:       { type: Object, required: true },
  isFavorite: { type: Boolean, default: false },
})
defineEmits(['watch', 'trailer', 'toggle-favorite'])

const bgImage = computed(() =>
  props.film.images?.[0]?.imageUrl ||
  props.film.images?.[0]?.previewUrl ||
  props.film.backdropUrl ||
  props.film.posterUrl ||
  null
)

const genresLine = computed(() => (props.film.genres || []).join(', '))

const votes = computed(() => {
  const v = props.film.votesCount ?? props.film.ratingCount ?? props.film.votes
  if (!v) return null
  return Number(v).toLocaleString('ru-RU')
})

function formatRating(r) {
  return r ? Number(r).toFixed(1) : '—'
}
function formatDuration(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h > 0 ? `${h} ч ${m} мин` : `${m} мин`
}
</script>

<style scoped>
.fh {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) 0;
}

.fh__inner {
  display: flex;
  gap: var(--sp-16);
  align-items: stretch;
}

/* ── Poster (desktop) ── */
.fh__poster {
  position: relative;
  flex-shrink: 0;
  width: clamp(12rem, 20vw, 18.25rem); /* 292px */
  border-radius: var(--radius-lg);
  align-self: stretch;
}
.fh__poster-glow {
  position: absolute;
  inset: -0.5rem;
  border-radius: var(--radius-lg);
  background: radial-gradient(closest-side, rgba(110, 11, 1, 0.45), transparent 80%);
  filter: blur(16px);
  z-index: 0;
}
.fh__poster-img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-lg);
  display: block;
}

/* Mobile background image — hidden on desktop */
.fh__mobile-img { display: none; }

/* ── Info card ── */
.fh__card {
  position: relative;
  flex: 1;
  min-width: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: linear-gradient(249deg, #2a1a14 5%, #15110a 95%);
}
.fh__card-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: blur(40px) saturate(1.2);
  transform: scale(1.2);
  opacity: 0.55;
}
.fh__card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(249deg, rgba(26,11,8,0.55) 0%, rgba(14,13,11,0.85) 100%);
}

.fh__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 4vw, 4rem);
  padding: clamp(1.5rem, 3vw, 2.5rem);
  height: 100%;
  justify-content: center;
}

.fh__label {
  font-family: var(--font-body);
  font-weight: var(--fw-semibold);
  font-size: 0.6875rem;
  letter-spacing: 0.124em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.fh__title {
  font-family: var(--font-heading);
  font-weight: var(--fw-medium);
  font-size: clamp(2rem, 5vw, 4.5rem);
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.fh__stars-block {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.fh__stars { display: flex; align-items: baseline; gap: var(--sp-3); }
.fh__rating {
  font-family: var(--font-heading);
  font-weight: var(--fw-semibold);
  font-size: var(--fs-2xl);
  color: var(--color-text-primary);
}
.fh__votes { font-size: var(--fs-base); color: var(--color-text-muted); }

.fh__params {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
}
.fh__param { font-size: var(--fs-base); color: var(--color-text-muted); }
.fh__param + .fh__param::before {
  content: '·';
  margin: 0 0.5rem;
  color: var(--color-text-muted);
  opacity: 0.55;
}

.fh__desc {
  font-size: 1.25rem;
  line-height: 1.5;
  color: #cfc6b2;
  max-width: 45rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.fh__actions { display: flex; gap: var(--sp-3); flex-wrap: wrap; }

/* ── Mobile ── */
@media (max-width: 768px) {
  .fh {
    padding: 0;
    max-width: 100%;
  }

  .fh__inner {
    position: relative;
    flex-direction: column;
    gap: 0;
    min-height: min(680px, 82svh);
  }

  /* Desktop poster hidden */
  .fh__poster { display: none; }

  /* Background image fills entire section */
  .fh__mobile-img {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .fh__mobile-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  /* Card covers the section, content at bottom */
  .fh__card {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    background: transparent;
    border-radius: 0;
    overflow: visible;
    z-index: 1;
  }

  /* No blurred bg */
  .fh__card-bg { display: none; }

  /* Two gradients: darken top (nav area) + darken bottom (content area) */
  .fh__card-overlay {
    background:
      linear-gradient(0deg, rgba(26,11,8,0) 70%, rgba(34,15,11,0.74) 91%, rgb(26,11,8) 99%),
      linear-gradient(180deg, rgba(26,11,8,0) 9%, rgb(26,11,8) 79%);
  }

  /* Content at bottom, left-aligned */
  .fh__content {
    padding: 0 1rem 2.5rem;
    gap: 0.75rem;
    height: auto;
    justify-content: flex-end;
    align-items: flex-start;
    text-align: left;
  }

  /* Label hidden on mobile */
  .fh__label { display: none; }

  /* Title 34px */
  .fh__title { font-size: 2.125rem; line-height: 1.05; }

  /* Rating + duration on one line */
  .fh__stars-block { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 0; }
  .fh__stars { gap: 0; }
  .fh__stars::after { content: ' · '; opacity: 0.55; margin: 0 0.4rem; color: var(--color-text-muted); }
  .fh__rating { font-size: var(--fs-base); font-family: var(--font-body); font-weight: var(--fw-semibold); }
  .fh__votes { display: none; }

  /* Hide year/country/genre/age, keep duration */
  .fh__param--meta { display: none; }

  /* Description: 14px, 3 lines max */
  .fh__desc {
    font-size: var(--fs-base);
    line-height: 1.5;
    -webkit-line-clamp: 3;
    text-align: left;
    max-width: 100%;
  }

  /* Buttons left-aligned, no Трейлер */
  .fh__actions { justify-content: flex-start; }
  .fh__btn-trailer { display: none; }

  /* Like button: icon only, 52×52 */
  .fh__like-label { display: none; }
  .fh__actions :deep(.app-btn--like) {
    width: 3.25rem !important;
    height: 3.25rem !important;
    min-width: 3.25rem !important;
    padding: 0 !important;
    border-radius: var(--radius-md) !important;
    justify-content: center;
  }
  .fh__actions :deep(.app-btn--like .app-btn__label) { display: none; }
}
</style>
