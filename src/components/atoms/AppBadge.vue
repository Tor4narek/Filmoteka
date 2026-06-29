<template>
  <span class="app-badge">
    <span class="app-badge__star" aria-hidden="true">★</span>
    <span class="app-badge__score">{{ formattedScore }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  score: { type: Number, required: true },
})

const formattedScore = computed(() =>
  props.score % 1 === 0 ? props.score.toFixed(1) : String(props.score)
)
</script>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3125rem;
  padding: 0.21875rem 0.625rem;
  background: var(--color-overlay-dark);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(4px);
  font-family: var(--font-body);
  font-weight: var(--fw-semibold);
  font-size: var(--fs-xs);
  line-height: var(--fs-lg);
}

.app-badge__star { color: var(--color-accent); }
.app-badge__score { color: var(--color-text-primary); }
</style>
