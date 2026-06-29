<template>
  <component
    :is="tag"
    class="app-btn"
    :class="[`app-btn--${variant}`, `app-btn--${size}`, { 'app-btn--icon-only': iconOnly }]"
    :disabled="disabled || loading"
    v-bind="attrs"
  >
    <span v-if="$slots.icon || icon" class="app-btn__icon">
      <slot name="icon">{{ icon }}</slot>
    </span>
    <span v-if="!iconOnly" class="app-btn__label">
      <slot />
    </span>
  </component>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

const props = defineProps({
  variant:  { type: String, default: 'primary' }, // primary | secondary | ghost | like
  size:     { type: String, default: 'md' },       // md | sm
  tag:      { type: String, default: 'button' },
  icon:     { type: String, default: null },
  iconOnly: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  loading:  { type: Boolean, default: false },
})

const attrs = useAttrs()
</script>

<style scoped>
.app-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: var(--btn-height);
  padding: 0 1.75rem;   /* 28px */
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-weight: var(--fw-semibold);
  font-size: var(--fs-btn);
  line-height: var(--lh-tight);
  white-space: nowrap;
  transition: opacity var(--transition), background var(--transition);
  cursor: pointer;
  border: none;
  text-decoration: none;
}

.app-btn:disabled { opacity: 0.4; cursor: not-allowed; }

/* Variants */
.app-btn--primary {
  background: var(--color-accent);
  color: var(--color-btn-text);
}
.app-btn--primary:hover:not(:disabled) { opacity: 0.88; }

.app-btn--secondary {
  background: var(--color-surface-glass-10);
  color: var(--color-text-primary);
  backdrop-filter: blur(6px);
}
.app-btn--secondary:hover:not(:disabled) { opacity: 0.82; }

.app-btn--ghost {
  background: var(--color-surface-glass-10);
  color: var(--color-text-primary);
}
.app-btn--ghost:hover:not(:disabled) { opacity: 0.8; }

.app-btn--like {
  background: var(--color-surface-glass-10);
  color: var(--color-text-primary);
  backdrop-filter: blur(6px);
  gap: 0.5rem;
}
.app-btn--like:hover:not(:disabled) { opacity: 0.82; }

/* Sizes */
.app-btn--sm {
  height: var(--btn-height-sm);
  padding: 0 1rem;
  font-size: var(--fs-base);
  border-radius: var(--radius-sm);
}

.app-btn--icon-only {
  padding: 0;
  width: var(--btn-height);
  border-radius: var(--radius-pill);
}
.app-btn--sm.app-btn--icon-only {
  width: var(--btn-height-sm);
}

.app-btn__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  flex-shrink: 0;
}
</style>
