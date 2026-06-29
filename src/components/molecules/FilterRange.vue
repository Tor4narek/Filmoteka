<template>
  <div class="filter-range">
    <button
      type="button"
      class="filter-range__header"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ title }}</span>
      <svg
        class="filter-range__chevron"
        :class="{ 'filter-range__chevron--open': open }"
        width="16" height="16" viewBox="0 0 16 16" fill="none"
        aria-hidden="true"
      >
        <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>

    <div v-show="open" class="filter-range__inputs">
      <label :for="`${uid}-from`" class="sr-only">{{ title }} от</label>
      <input
        :id="`${uid}-from`"
        type="number"
        class="filter-range__input"
        :placeholder="`От (${min})`"
        :min="min"
        :max="modelValue[1] || max"
        :value="modelValue[0]"
        @input="emit('update:modelValue', [+$event.target.value || null, modelValue[1]])"
      />
      <label :for="`${uid}-to`" class="sr-only">{{ title }} до</label>
      <input
        :id="`${uid}-to`"
        type="number"
        class="filter-range__input"
        :placeholder="`До (${max})`"
        :min="modelValue[0] || min"
        :max="max"
        :value="modelValue[1]"
        @input="emit('update:modelValue', [modelValue[0], +$event.target.value || null])"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title:      { type: String, required: true },
  min:        { type: Number, default: 1900 },
  max:        { type: Number, default: new Date().getFullYear() },
  modelValue: { type: Array, default: () => [null, null] },
})
const emit = defineEmits(['update:modelValue'])
const open = ref(true)
const uid = Math.random().toString(36).slice(2)
</script>

<style scoped>
.sr-only {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.filter-range { display: flex; flex-direction: column; gap: var(--sp-4); }

.filter-range__header {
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

.filter-range__chevron {
  flex-shrink: 0;
  color: var(--color-text-secondary);
  transition: transform var(--transition);
}
.filter-range__chevron--open { transform: rotate(180deg); }

.filter-range__inputs {
  display: flex;
  gap: 0.75rem;
}

.filter-range__input {
  flex: 1;
  height: var(--btn-height);
  padding: 0 1.75rem;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  text-align: center;
  backdrop-filter: blur(6px);
  transition: border-color var(--transition);
  -moz-appearance: textfield;
}
.filter-range__input::-webkit-outer-spin-button,
.filter-range__input::-webkit-inner-spin-button { -webkit-appearance: none; }
.filter-range__input::placeholder { font-weight: var(--fw-regular); color: var(--color-text-secondary); }
.filter-range__input:focus { border-color: var(--color-accent); outline: none; }
</style>
