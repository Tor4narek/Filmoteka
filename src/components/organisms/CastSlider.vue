<template>
  <section class="cast-slider" :aria-label="title">
    <div class="cast-slider__head">
      <h2 class="cast-slider__title text-h2">{{ title }}</h2>
      <div v-if="cast.length" class="cast-slider__nav" role="group" aria-label="Прокрутка">
        <button class="cast-slider__arrow" aria-label="Назад" @click="scroll(-1)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button class="cast-slider__arrow" aria-label="Вперёд" @click="scroll(1)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>

    <ul ref="track" class="cast-slider__track">
      <li v-for="member in cast" :key="member.id" class="cast-slider__item">
        <PersonMiniCard
          :to="`/persons/${member.id}`"
          :name="member.name"
          :role="member.role || member.character"
          :photo-url="member.photoUrl || member.photo"
        />
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import PersonMiniCard from '@/components/molecules/PersonMiniCard.vue'

defineProps({
  cast:  { type: Array, default: () => [] },
  title: { type: String, default: 'В ролях' },
})

const track = ref(null)
function scroll(dir) {
  if (!track.value) return
  const amount = track.value.clientWidth * 0.8
  track.value.scrollBy({ left: dir * amount, behavior: 'smooth' })
}
</script>

<style scoped>
.cast-slider { display: flex; flex-direction: column; gap: var(--sp-5); }

.cast-slider__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
}
.cast-slider__title { color: var(--color-text-primary); }

.cast-slider__nav { display: flex; gap: var(--sp-2); flex-shrink: 0; }
.cast-slider__arrow {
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
.cast-slider__arrow:hover { background: var(--color-surface-glass); border-color: var(--color-accent); }

.cast-slider__track {
  display: flex;
  gap: var(--sp-6);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: var(--sp-2);
}
.cast-slider__track::-webkit-scrollbar { display: none; }

.cast-slider__item { flex-shrink: 0; scroll-snap-align: start; }

@media (max-width: 768px) {
  .cast-slider__arrow { display: none; }
}
</style>
