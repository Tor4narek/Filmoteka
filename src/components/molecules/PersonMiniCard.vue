<template>
  <router-link :to="to" class="person-card" :aria-label="name">
    <div class="person-card__photo-wrap">
      <img
        v-if="photoUrl"
        :src="photoUrl"
        :alt="name"
        class="person-card__photo"
        loading="lazy"
      />
      <div v-else class="person-card__photo-placeholder" aria-hidden="true">
        {{ initial }}
      </div>
    </div>
    <p class="person-card__name">{{ name }}</p>
    <p v-if="role" class="person-card__role">{{ role }}</p>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  to:       { type: [String, Object], required: true },
  name:     { type: String, required: true },
  role:     { type: String, default: null },
  photoUrl: { type: String, default: null },
})

const initial = computed(() => props.name?.charAt(0)?.toUpperCase() || '?')
</script>

<style scoped>
.person-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--sp-2);
  text-decoration: none;
  flex-shrink: 0;
  scroll-snap-align: start;
}

.person-card__photo-wrap {
  width: clamp(4.5rem, 8vw, 6rem);
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  background: var(--color-surface-glass);
}
.person-card__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}
.person-card:hover .person-card__photo { transform: scale(1.06); }

.person-card__photo-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading);
  font-size: var(--fs-2xl);
  color: var(--color-text-secondary);
  background: linear-gradient(135deg, var(--color-card-from), var(--color-card-to));
}

.person-card__name {
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--color-text-primary);
  max-width: 7rem;
}
.person-card__role {
  font-size: var(--fs-xs);
  color: var(--color-text-secondary);
  max-width: 7rem;
}
</style>
