<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    class="app-toggle"
    :class="{ 'app-toggle--on': modelValue }"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <span class="app-toggle__thumb" />
  </button>
</template>

<script setup>
defineProps({ modelValue: { type: Boolean, default: false } })
defineEmits(['update:modelValue'])
</script>

<style scoped>
.app-toggle {
  display: inline-flex;
  align-items: center;
  width: 2.5rem;
  height: 1.375rem;
  border-radius: var(--radius-pill);
  background: var(--color-border);
  border: none;
  cursor: pointer;
  padding: 0.125rem;
  transition: background var(--transition);
}
.app-toggle--on { background: var(--color-accent); }

.app-toggle__thumb {
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: var(--color-text-primary);
  transition: transform var(--transition);
  flex-shrink: 0;
}
.app-toggle--on .app-toggle__thumb { transform: translateX(1.125rem); }
</style>
