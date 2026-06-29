<template>
  <div class="poster-wrap">
    <router-link :to="to" class="poster" :aria-label="title">
      <div class="poster__img-wrap">
        <img
          v-if="posterUrl"
          :src="posterUrl"
          :alt="title"
          class="poster__img"
          loading="lazy"
        />
        <div v-else class="poster__placeholder" aria-hidden="true" />

        <AppBadge v-if="rating" :score="rating" class="poster__badge" />

        <div class="poster__overlay" aria-hidden="true">
          <p class="poster__title">{{ title }}</p>
          <p v-if="year" class="poster__year">{{ year }}</p>
        </div>
      </div>
    </router-link>

    <button
      v-if="filmId"
      type="button"
      class="poster__like"
      :class="{ 'poster__like--active': liked }"
      :aria-label="liked ? 'Убрать из избранного' : 'Добавить в избранное'"
      @click.prevent="onLike"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AppBadge from '@/components/atoms/AppBadge.vue'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps({
  to:        { type: String, required: true },
  title:     { type: String, required: true },
  posterUrl: { type: String, default: null },
  rating:    { type: Number, default: null },
  year:      { type: Number, default: null },
  filmId:    { type: [String, Number], default: null },
})

const favStore = useFavoritesStore()
const liked = computed(() => props.filmId ? favStore.isFavorite(props.filmId) : false)

function onLike() {
  favStore.toggle(props.filmId)
}
</script>

<style scoped>
.poster-wrap {
  position: relative;
  display: block;
}

.poster {
  display: block;
  text-decoration: none;
}

.poster__img-wrap {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 2 / 3;
  background: linear-gradient(155deg, var(--color-card-from) 0%, var(--color-card-to) 100%);
}

.poster__img,
.poster__placeholder {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}
.poster:hover .poster__img { transform: scale(1.05); }

.poster__placeholder {
  background: linear-gradient(155deg, var(--color-card-from) 0%, var(--color-card-to) 100%);
}

.poster__badge {
  position: absolute;
  top: 0.625rem;
  right: 0.5rem;
}

/* Title revealed on hover (как в макете — градиент скрыт по умолчанию) */
.poster__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.125rem;
  padding: var(--sp-3);
  background: linear-gradient(to top, rgba(14,13,11,0.85) 0%, rgba(14,13,11,0) 45%);
  opacity: 0;
  transition: opacity var(--transition);
}
.poster:hover .poster__overlay,
.poster:focus-visible .poster__overlay { opacity: 1; }

.poster__title {
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--color-text-primary);
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.poster__year {
  font-size: var(--fs-xs);
  color: var(--color-text-secondary);
}

/* ── Like button ── */
.poster__like {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: rgba(14, 13, 11, 0.6);
  backdrop-filter: blur(4px);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(244, 236, 220, 0.6);
  opacity: 0;
  transition: opacity var(--transition), color var(--transition), background var(--transition);
  z-index: 1;
}
.poster-wrap:hover .poster__like { opacity: 1; }
.poster__like:hover { color: #e05a5a; background: rgba(14, 13, 11, 0.8); }
.poster__like--active {
  opacity: 1;
  color: #e05a5a;
}
.poster__like--active svg { fill: #e05a5a; }
</style>
