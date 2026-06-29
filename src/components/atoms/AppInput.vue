<template>
  <div class="app-input" :class="{ 'app-input--error': error }">
    <label v-if="label" :for="id" class="app-input__label">{{ label }}</label>
    <div class="app-input__wrap">
      <input
        :id="id"
        class="app-input__field"
        :type="inputType"
        :placeholder="placeholder"
        :value="modelValue"
        :disabled="disabled"
        :autocomplete="autocomplete"
        v-bind="$attrs"
        @input="$emit('update:modelValue', $event.target.value)"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="app-input__toggle"
        :aria-label="showPassword ? 'Скрыть пароль' : 'Показать пароль'"
        @click="showPassword = !showPassword"
      >
        <svg v-if="showPassword" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
          <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
    </div>
    <span v-if="error" class="app-input__error" role="alert">{{ error }}</span>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue:   { type: String, default: '' },
  label:        { type: String, default: null },
  placeholder:  { type: String, default: '' },
  type:         { type: String, default: 'text' },
  id:           { type: String, default: () => `input-${Math.random().toString(36).slice(2)}` },
  error:        { type: String, default: null },
  disabled:     { type: Boolean, default: false },
  autocomplete: { type: String, default: 'off' },
})
defineEmits(['update:modelValue'])

const showPassword = ref(false)
const inputType = computed(() =>
  props.type === 'password' ? (showPassword.value ? 'text' : 'password') : props.type
)
</script>

<style scoped>
.app-input { display: flex; flex-direction: column; gap: var(--sp-2); }

.app-input__label {
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  color: var(--color-text-primary);
}

.app-input__wrap { position: relative; }

.app-input__field {
  width: 100%;
  height: var(--btn-height);
  padding: 0 1rem;
  background: var(--color-surface-glass);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--fs-base);
  color: var(--color-text-primary);
  backdrop-filter: blur(6px);
  transition: border-color var(--transition);
}
.app-input__field::placeholder { color: var(--color-text-muted); }
.app-input__field:focus { border-color: var(--color-accent); }
.app-input__field:disabled { opacity: 0.4; cursor: not-allowed; }

.app-input--error .app-input__field { border-color: #e05a5a; }

.app-input__toggle {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: var(--fs-base);
  opacity: 0.6;
  transition: opacity var(--transition);
}
.app-input__toggle:hover { opacity: 1; }

.app-input__error {
  font-size: var(--fs-sm);
  color: #e05a5a;
}
</style>
