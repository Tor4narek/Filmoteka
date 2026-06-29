<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <label :for="inputId" class="sr-only">Поиск фильмов и сериалов</label>
    <span class="search-bar__icon" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5"/>
        <path d="m13 13 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </span>
    <input
      :id="inputId"
      type="search"
      class="search-bar__input"
      placeholder="Найти фильм, сериал или актёра"
      :value="modelValue"
      autocomplete="off"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </form>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'search'])
const router = useRouter()
const inputId = `search-${Math.random().toString(36).slice(2)}`

function onSubmit() {
  if (props.modelValue.trim()) {
    router.push({ name: 'search', query: { q: props.modelValue.trim() } })
    emit('search', props.modelValue.trim())
  }
}
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 20rem;
}

.search-bar__icon {
  position: absolute;
  left: 1.3125rem;
  color: var(--color-text-muted);
  display: flex;
  pointer-events: none;
  z-index: 1;
}

.search-bar__input {
  width: 100%;
  height: 2.75rem;
  padding: 0 1.25rem 0 3rem;
  background: var(--color-surface-glass);
  border: 1px solid var(--color-surface-glass);
  border-radius: var(--radius-pill);
  font-size: var(--fs-sm);
  color: var(--color-text-primary);
  transition: border-color var(--transition);
}
.search-bar__input::placeholder { color: var(--color-text-muted); }
.search-bar__input:focus { border-color: var(--color-border); outline: none; }
.search-bar__input::-webkit-search-cancel-button { display: none; }
</style>
