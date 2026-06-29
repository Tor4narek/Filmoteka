<template>
  <section class="films-grid" :aria-label="title || 'Список фильмов'">
    <h2 v-if="title" class="films-grid__title text-h2">{{ title }}</h2>

    <div v-if="loading" class="films-grid__grid">
      <div v-for="n in skeletonCount" :key="n" class="films-grid__skeleton" aria-hidden="true" />
    </div>

    <div v-else-if="films.length" class="films-grid__grid">
      <PosterCard
        v-for="film in films"
        :key="film.id"
        :to="`/${film.type === 'serial' ? 'serials' : 'films'}/${film.id}`"
        :title="film.title"
        :poster-url="film.posterUrl"
        :rating="film.rating"
        :year="film.year"
        :film-id="film.id"
      />
    </div>

    <p v-else class="films-grid__empty">Ничего не найдено</p>

    <div v-if="hasMore && !loading" class="films-grid__more">
      <AppButton variant="secondary" @click="$emit('load-more')">
        Загрузить ещё
      </AppButton>
    </div>
  </section>
</template>

<script setup>
import PosterCard from '@/components/molecules/PosterCard.vue'
import AppButton from '@/components/atoms/AppButton.vue'

defineProps({
  films:         { type: Array, default: () => [] },
  title:         { type: String, default: null },
  loading:       { type: Boolean, default: false },
  hasMore:       { type: Boolean, default: false },
  skeletonCount: { type: Number, default: 12 },
})
defineEmits(['load-more'])
</script>

<style scoped>
.films-grid { display: flex; flex-direction: column; gap: var(--sp-6); }

.films-grid__title { color: var(--color-text-primary); }

.films-grid__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  gap: 1.25rem; /* 20px */
}

.films-grid__skeleton {
  aspect-ratio: 2 / 3;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.films-grid__empty {
  color: var(--color-text-secondary);
  font-size: var(--fs-base);
  text-align: center;
  padding: var(--sp-16) 0;
}

.films-grid__more {
  display: flex;
  justify-content: center;
  padding-top: var(--sp-4);
}
</style>
