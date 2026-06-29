<template>
  <article class="lcard" :class="`lcard--${variant}`">
    <router-link :to="to" class="lcard__link" :aria-label="title">
      <div class="lcard__img-wrap">
        <img v-if="imageSrc" :src="imageSrc" :alt="title" class="lcard__img" loading="lazy" />
        <div v-else class="lcard__img-placeholder" aria-hidden="true" />

        <!-- feature: градиент + рейтинг + нижняя строка (заголовок + кнопка) -->
        <template v-if="variant === 'feature'">
          <div class="lcard__overlay" aria-hidden="true" />

          <!-- Рейтинг — top-right -->
          <div v-if="rating" class="lcard__rating-badge">
            <span class="lcard__rating-star">★</span>
            <span class="lcard__rating-val">{{ Number(rating).toFixed(1) }}</span>
          </div>

          <!-- Нижняя строка: заголовок + кнопка «Смотреть» -->
          <div class="lcard__bottom">
            <p class="lcard__overlay-title">{{ title }}</p>
            <span class="lcard__watch">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Смотреть
            </span>
          </div>
        </template>

        <!-- continue: значок длительности -->
        <template v-else>
          <span v-if="durationLabel" class="lcard__duration">{{ durationLabel }}</span>
        </template>
      </div>

      <!-- мета ниже картинки (continue) -->
      <div v-if="variant === 'continue'" class="lcard__meta">
        <p class="lcard__title">{{ title }}</p>
        <p v-if="metaLine" class="lcard__subtitle">{{ metaLine }}</p>
      </div>
    </router-link>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  to:          { type: [String, Object], required: true },
  title:       { type: String, required: true },
  imageUrl:    { type: String, default: null },
  previewUrl:  { type: String, default: null },
  backdropUrl: { type: String, default: null },
  posterUrl:   { type: String, default: null },
  rating:      { type: Number, default: null },
  year:        { type: Number, default: null },
  genres:      { type: Array, default: () => [] },
  duration:    { type: Number, default: null },
  variant:     { type: String, default: 'continue' }, // continue | feature
})

const imageSrc = computed(() =>
  props.imageUrl || props.backdropUrl || props.previewUrl || props.posterUrl || null
)

const durationLabel = computed(() => {
  if (!props.duration) return null
  const h = Math.floor(props.duration / 60)
  const m = props.duration % 60
  return h > 0 ? `${h} ч ${m} мин` : `${m} мин`
})

const metaLine = computed(() => {
  const parts = []
  if (props.year) parts.push(props.year)
  if (props.genres?.length) parts.push(...props.genres.slice(0, 2))
  return parts.join(' · ')
})
</script>

<style scoped>
.lcard {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  scroll-snap-align: start;
}

.lcard__link {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  text-decoration: none;
}

.lcard__img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface-glass);
}

.lcard__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.35s ease;
}
.lcard:hover .lcard__img { transform: scale(1.04); }

.lcard__img-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--color-card-from) 0%, var(--color-card-to) 100%);
}

/* ── continue ── */
.lcard__duration {
  position: absolute;
  right: var(--sp-3);
  bottom: var(--sp-3);
  padding: var(--sp-1) var(--sp-2);
  background: var(--color-overlay-dark);
  color: var(--color-text-primary);
  font-size: var(--fs-xs);
  border-radius: var(--radius-sm);
  backdrop-filter: blur(4px);
}

.lcard__meta { display: flex; flex-direction: column; gap: var(--sp-1); }
.lcard__title {
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  color: var(--color-text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.lcard__subtitle { font-size: var(--fs-sm); color: var(--color-text-secondary); }

/* ── feature ── */
.lcard__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top,
    rgba(0,0,0,0.80) 0%,
    rgba(0,0,0,0.35) 50%,
    rgba(0,0,0,0) 100%
  );
  pointer-events: none;
}

/* Рейтинг — top right */
.lcard__rating-badge {
  position: absolute;
  top: 10px;
  right: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3.5px 10px 4px;
  background: rgba(14,13,11,0.78);
  backdrop-filter: blur(4px);
  border-radius: 999px;
}
.lcard__rating-star {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-accent);
  line-height: 18px;
}
.lcard__rating-val {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 18px;
}

/* Нижняя строка: заголовок + кнопка */
.lcard__bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: 1rem;
  gap: var(--sp-3);
}

.lcard__overlay-title {
  flex: 1;
  min-width: 0;
  font-family: var(--font-heading);
  font-weight: var(--fw-medium);
  font-size: 1.125rem; /* 18px */
  line-height: 1.1;
  color: var(--color-text-primary);
  text-shadow: 0 2px 12px rgba(0,0,0,0.6);
}

/* Кнопка «Смотреть» — 164×52px из Figma */
.lcard__watch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  width: 164px;
  height: 52px;
  flex-shrink: 0;
  background: var(--color-accent);
  color: var(--color-btn-text);
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  border-radius: 12px;
  text-decoration: none;
  transition: filter var(--transition);
}
.lcard:hover .lcard__watch { filter: brightness(1.08); }

@media (max-width: 768px) {
  .lcard__watch { display: none; }
}
</style>
