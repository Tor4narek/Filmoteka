<template>
  <div class="switch-tabs" role="tablist" :aria-label="ariaLabel">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      role="tab"
      type="button"
      class="switch-tabs__tab"
      :class="{ 'switch-tabs__tab--active': modelValue === tab.value }"
      :aria-selected="modelValue === tab.value"
      @click="$emit('update:modelValue', tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  tabs:       { type: Array, required: true }, // [{ label, value }]
  modelValue: { type: String, required: true },
  ariaLabel:  { type: String, default: 'Вкладки' },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.switch-tabs {
  display: flex;
  width: 100%;
  background: var(--color-surface-glass);
  border-radius: var(--radius-md);
  padding: 0.25rem;
  gap: 0.25rem;
}

.switch-tabs__tab {
  flex: 1;
  height: calc(var(--btn-height) - 0.5rem);
  border-radius: calc(var(--radius-md) - 2px);
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
}
.switch-tabs__tab:hover:not(.switch-tabs__tab--active) {
  color: var(--color-text-primary);
}
.switch-tabs__tab--active {
  background: var(--color-surface-glass-10);
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}
</style>
