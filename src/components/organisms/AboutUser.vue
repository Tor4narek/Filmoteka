<template>
  <section class="about-user">
    <div class="about-user__avatar-wrap">
      <img
        v-if="user.avatarUrl"
        :src="user.avatarUrl"
        :alt="user.name || ''"
        class="about-user__avatar"
      />
      <span v-else class="about-user__avatar-placeholder" aria-hidden="true">
        {{ initials }}
      </span>
    </div>
    <div class="about-user__info">
      <h1 class="about-user__name">{{ user.name }}</h1>
      <p class="about-user__email">{{ user.email }}</p>
    </div>
    <div v-if="$slots.actions" class="about-user__actions">
      <slot name="actions" />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ user: { type: Object, required: true } })

const initials = computed(() => {
  const name = props.user.name || ''
  return name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() || '')
    .join('')
  || '?'
})
</script>

<style scoped>
.about-user {
  display: flex;
  align-items: center;
  gap: var(--sp-6);
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: 1.75rem 2rem;
}

.about-user__avatar-wrap { flex-shrink: 0; }

.about-user__avatar,
.about-user__avatar-placeholder {
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.about-user__avatar { object-fit: cover; }
.about-user__avatar-placeholder {
  background: rgba(139, 60, 50, 0.6);
  font-size: 1.5rem;
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  letter-spacing: 0.02em;
}

.about-user__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  min-width: 0;
}

.about-user__name {
  font-family: var(--font-body);
  font-size: 1.375rem;
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.about-user__email {
  font-size: var(--fs-sm);
  color: var(--color-text-secondary);
}

.about-user__actions { flex-shrink: 0; }

/* ── Mobile ── */
@media (max-width: 768px) {
  .about-user {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2rem 1.5rem;
    background: transparent;
  }

  .about-user__avatar,
  .about-user__avatar-placeholder {
    width: 6.25rem;
    height: 6.25rem;
    font-size: 2rem;
  }

  .about-user__info { align-items: center; }
  .about-user__name { font-size: 1.25rem; }
  .about-user__actions { width: 100%; }
  .about-user__actions :deep(.app-btn) { width: 100%; }
}
</style>
