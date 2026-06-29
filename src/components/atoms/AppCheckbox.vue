<template>
  <label class="app-checkbox">
    <input
      type="checkbox"
      class="app-checkbox__input"
      :checked="modelValue"
      :value="value"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="app-checkbox__box" aria-hidden="true"></span>
    <span class="app-checkbox__label">{{ label }}</span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  label:      { type: String, required: true },
  value:      { type: String, default: null },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.app-checkbox {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
}

.app-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.app-checkbox__box {
  width: 1.5rem;
  height: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  backdrop-filter: blur(6px);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition), border-color var(--transition);
}
.app-checkbox__box::after {
  content: '';
  width: 0.375rem;
  height: 0.625rem;
  border: 2px solid var(--color-btn-text);
  border-top: none;
  border-left: none;
  transform: rotate(45deg) translateY(-1px);
  opacity: 0;
  transition: opacity var(--transition);
}

.app-checkbox__input:checked + .app-checkbox__box {
  background: var(--color-accent);
  border-color: var(--color-accent);
}
.app-checkbox__input:checked + .app-checkbox__box::after { opacity: 1; }
.app-checkbox__input:focus-visible + .app-checkbox__box {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.app-checkbox__label {
  font-size: var(--fs-base);
  color: var(--color-text-primary);
  line-height: var(--lh-normal);
}
</style>
