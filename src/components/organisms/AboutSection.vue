<template>
  <section class="about" aria-labelledby="about-heading">
    <h2 id="about-heading" class="sr-only">{{ heading }}</h2>
    <div class="about__inner">
      <p class="about__text">{{ description }}</p>

      <dl v-if="details.length" class="about__panel">
        <div v-for="detail in details" :key="detail.label" class="about__row">
          <dt class="about__label">{{ detail.label }}</dt>
          <dd class="about__value">
            <template v-if="detail.links">
              <router-link
                v-for="link in detail.links"
                :key="link.id"
                :to="link.to"
                class="about__link"
              >{{ link.label }}</router-link>
            </template>
            <span v-else>{{ detail.value }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
defineProps({
  description: { type: String, default: '' },
  heading:     { type: String, default: 'О фильме' },
  details: {
    type: Array,
    default: () => [],
    // [{ label, value?, links?: [{ id, label, to }] }]
  },
})
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.about__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-12);
}

.about__text {
  font-size: clamp(1rem, 1.4vw, 1.25rem); /* 20px */
  line-height: 1.5;
  color: var(--color-text-secondary);
  max-width: 40rem;
  flex: 1;
}

/* details glass panel */
.about__panel {
  flex-shrink: 0;
  width: 21.875rem; /* 350px */
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: var(--sp-6);
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.about__row {
  display: flex;
  gap: var(--sp-2);
  align-items: baseline;
}

.about__label {
  flex-shrink: 0;
  width: 8rem; /* 128px */
  font-size: var(--fs-base);
  color: var(--color-text-label);
}

.about__value {
  font-size: var(--fs-base);
  color: var(--color-text-primary);
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem var(--sp-2);
}

.about__link {
  color: var(--color-text-primary);
  transition: color var(--transition);
}
.about__link:hover { color: var(--color-accent); }

@media (max-width: 768px) {
  .about__inner { flex-direction: column; gap: var(--sp-6); }
  .about__panel { width: 100%; }
}
</style>
