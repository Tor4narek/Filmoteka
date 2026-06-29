<template>
  <ul class="film-params">
    <li v-if="year" class="film-params__item">{{ year }}</li>
    <li v-for="genre in genres" :key="genre" class="film-params__item">{{ genre }}</li>
    <li v-if="duration" class="film-params__item">{{ formattedDuration }}</li>
    <li v-if="seasons" class="film-params__item">{{ seasons }} сез.</li>
    <li v-for="country in countries" :key="country" class="film-params__item">{{ country }}</li>
  </ul>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  year:      { type: Number, default: null },
  genres:    { type: Array,  default: () => [] },
  duration:  { type: Number, default: null }, // minutes
  seasons:   { type: Number, default: null },
  countries: { type: Array,  default: () => [] },
})

const formattedDuration = computed(() => {
  if (!props.duration) return ''
  const h = Math.floor(props.duration / 60)
  const m = props.duration % 60
  return h > 0 ? `${h} ч ${m} мин` : `${m} мин`
})
</script>

<style scoped>
.film-params {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0;
  list-style: none;
}

.film-params__item {
  font-size: var(--fs-sm);
  color: var(--color-text-secondary);
  font-weight: var(--fw-medium);
}

.film-params__item + .film-params__item::before {
  content: '·';
  margin: 0 0.5rem;
  color: var(--color-text-disabled);
}
</style>
