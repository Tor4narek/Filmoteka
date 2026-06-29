<template>
  <section class="films-slider" :aria-label="title">
    <div v-if="title" class="films-slider__head">
      <h2 class="films-slider__title text-h2">{{ title }}</h2>

      <!-- ToggleButtons: prev / next -->
      <div v-if="films.length" class="films-slider__nav" role="group" aria-label="Прокрутка">
        <button class="films-slider__arrow" aria-label="Назад" @click="scroll(-1)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button class="films-slider__arrow" aria-label="Вперёд" @click="scroll(1)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="films.length"
      ref="track"
      class="films-slider__track"
      :class="`films-slider__track--${size}`"
    >
      <!-- big → feature landscape -->
      <template v-if="size === 'big'">
        <LandscapeCard
          v-for="film in films"
          :key="film.id"
          class="films-slider__item films-slider__item--big"
          variant="feature"
          :to="`/${film.type === 'serial' ? 'serials' : 'films'}/${film.id}`"
          :title="film.title"
          :image-url="film.images?.[0]?.imageUrl"
          :preview-url="film.images?.[0]?.previewUrl"
          :backdrop-url="film.backdropUrl"
          :poster-url="film.posterUrl"
          :rating="film.rating"
        />
      </template>

      <!-- medium → continue landscape -->
      <template v-else-if="size === 'medium'">
        <LandscapeCard
          v-for="film in films"
          :key="film.id"
          class="films-slider__item films-slider__item--medium"
          variant="continue"
          :to="`/${film.type === 'serial' ? 'serials' : 'films'}/${film.id}`"
          :title="film.title"
          :image-url="film.images?.[0]?.imageUrl"
          :preview-url="film.images?.[0]?.previewUrl"
          :backdrop-url="film.backdropUrl"
          :poster-url="film.posterUrl"
          :year="film.year"
          :genres="film.genres"
          :duration="film.duration"
        />
      </template>

      <!-- small → poster -->
      <template v-else>
        <PosterCard
          v-for="film in films"
          :key="film.id"
          class="films-slider__item films-slider__item--small"
          :to="`/${film.type === 'serial' ? 'serials' : 'films'}/${film.id}`"
          :title="film.title"
          :poster-url="film.posterUrl"
          :rating="film.rating"
          :year="film.year"
        />
      </template>
    </div>

    <div v-else-if="loading" class="films-slider__track" :class="`films-slider__track--${size}`">
      <div
        v-for="n in skeletonCount"
        :key="n"
        class="films-slider__skeleton"
        :class="size === 'small' ? 'films-slider__item--small' : `films-slider__item--${size} films-slider__skeleton--landscape`"
        aria-hidden="true"
      />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import PosterCard from '@/components/molecules/PosterCard.vue'
import LandscapeCard from '@/components/molecules/LandscapeCard.vue'

defineProps({
  films:         { type: Array, default: () => [] },
  title:         { type: String, default: null },
  size:          { type: String, default: 'small' }, // small | medium | big
  loading:       { type: Boolean, default: false },
  skeletonCount: { type: Number, default: 6 },
})

const track = ref(null)

function scroll(dir) {
  if (!track.value) return
  const amount = track.value.clientWidth * 0.8
  track.value.scrollBy({ left: dir * amount, behavior: 'smooth' })
}
</script>

<style scoped>
.films-slider { display: flex; flex-direction: column; gap: var(--sp-5); }

.films-slider__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
}
.films-slider__title { color: var(--color-text-primary); }

/* ToggleButtons */
.films-slider__nav { display: flex; gap: var(--sp-2); flex-shrink: 0; }
.films-slider__arrow {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--color-surface-glass-10);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition), border-color var(--transition);
}
.films-slider__arrow:hover { background: var(--color-surface-glass); border-color: var(--color-accent); }

.films-slider__track {
  display: flex;
  gap: var(--sp-5);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: var(--sp-2);
}
.films-slider__track::-webkit-scrollbar { display: none; }

/* Item widths by size — ФИКСИРОВАННАЯ width (не min-width!), иначе flex-элемент
   раздувается до натуральной ширины картинки */
.films-slider__item--small  { width: clamp(8.75rem, 18vw, 12.5rem); flex: 0 0 auto; scroll-snap-align: start; }
.films-slider__item--medium { width: clamp(16rem, 32vw, 22rem);     flex: 0 0 auto; scroll-snap-align: start; }
.films-slider__item--big    { width: clamp(18rem, 52vw, 46.875rem); flex: 0 0 auto; scroll-snap-align: start; }

/* Skeletons */
.films-slider__skeleton {
  flex-shrink: 0;
  border-radius: var(--radius-lg);
  aspect-ratio: 2 / 3;
  background: linear-gradient(135deg, var(--color-surface-glass) 25%, var(--color-surface-glass-10) 50%, var(--color-surface-glass) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
.films-slider__skeleton--landscape { aspect-ratio: 16 / 9; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@media (max-width: 768px) {
  .films-slider__arrow { display: none; }
}
</style>
