<template>
  <div class="filter-group">
    <button
      type="button"
      class="filter-group__header"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ title }}</span>
      <svg
        class="filter-group__chevron"
        :class="{ 'filter-group__chevron--open': open }"
        width="16" height="16" viewBox="0 0 16 16" fill="none"
        aria-hidden="true"
      >
        <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>

    <div v-show="open" class="filter-group__list">
      <AppCheckbox
        v-for="opt in visibleOptions"
        :key="opt.value"
        :label="opt.label"
        :model-value="modelValue.includes(opt.value)"
        @update:model-value="toggle(opt.value, $event)"
      />
      <button
        v-if="options.length > limit"
        type="button"
        class="filter-group__show-all"
        @click="showAll = !showAll"
      >
        {{ showAll ? 'Скрыть' : 'Показать все' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppCheckbox from '@/components/atoms/AppCheckbox.vue'

const props = defineProps({
  title:      { type: String, required: true },
  options:    { type: Array, required: true }, // [{ label, value }]
  modelValue: { type: Array, default: () => [] },
  limit:      { type: Number, default: 5 },
})
const emit = defineEmits(['update:modelValue'])

const open = ref(true)
const showAll = ref(false)

const visibleOptions = computed(() =>
  showAll.value ? props.options : props.options.slice(0, props.limit)
)

function toggle(value, checked) {
  const next = checked
    ? [...props.modelValue, value]
    : props.modelValue.filter((v) => v !== value)
  emit('update:modelValue', next)
}
</script>

<style scoped>
.filter-group { display: flex; flex-direction: column; gap: var(--sp-4); }

.filter-group__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--fs-base);
  color: var(--color-text-primary);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 100%;
  text-align: left;
}

.filter-group__chevron {
  flex-shrink: 0;
  color: var(--color-text-secondary);
  transition: transform var(--transition);
}
.filter-group__chevron--open { transform: rotate(180deg); }

.filter-group__list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.filter-group__show-all {
  font-size: 0.7125rem;
  color: var(--color-text-disabled);
  background: none;
  border: none;
  cursor: pointer;
  text-align: center;
  padding: 0;
}
.filter-group__show-all:hover { color: var(--color-text-secondary); }
</style>
