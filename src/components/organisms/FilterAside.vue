<template>
  <!-- Desktop aside -->
  <aside class="filter-aside" aria-label="Фильтры">
    <FilterAsideContent
      :model-value="modelValue"
      :genres="genres"
      :countries="countries"
      :quality-options="qualityOptions"
      @update:model-value="$emit('update:modelValue', $event)"
      @apply="$emit('apply')"
    />
  </aside>

  <!-- Mobile overlay -->
  <Teleport to="body">
    <Transition name="filter-fade">
      <div v-if="mobileOpen" class="filter-aside-mobile__backdrop" @click="$emit('close-mobile')" />
    </Transition>
    <Transition name="filter-slide">
      <div
        v-if="mobileOpen"
        class="filter-aside-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Фильтры"
      >
        <!-- Header -->
        <div class="filter-aside-mobile__header">
          <span class="filter-aside-mobile__title">Фильтры</span>
          <button type="button" aria-label="Закрыть фильтры" class="filter-aside-mobile__close" @click="$emit('close-mobile')">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m2 2 12 12M14 2 2 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <!-- 2-column grid of filter groups -->
        <div class="filter-aside-mobile__body">
          <div class="filter-aside-mobile__grid">
            <!-- Рейтинг -->
            <FilterCheckboxGroup
              title="Рейтинг"
              :options="ratingOptions"
              :model-value="modelValue.ratingMin ? [String(modelValue.ratingMin)] : []"
              :limit="5"
              @update:model-value="update('ratingMin', $event[$event.length - 1] ? Number($event[$event.length - 1]) : null)"
            />
            <!-- Жанр -->
            <FilterCheckboxGroup
              title="Жанр"
              :options="genres.map(g => ({ label: g.name || g, value: g.id || g }))"
              :model-value="modelValue.genre || []"
              :limit="5"
              @update:model-value="update('genre', $event)"
            />
            <!-- Дополнительно -->
            <FilterCheckboxGroup
              title="Дополнительно"
              :options="qualityOptions.map(q => ({ label: q.label, value: q.id }))"
              :model-value="modelValue.quality || []"
              :limit="5"
              @update:model-value="update('quality', $event)"
            />
            <!-- Страна -->
            <FilterCheckboxGroup
              title="Страна"
              :options="countries.map(c => ({ label: c.name || c, value: c.id || c }))"
              :model-value="modelValue.country || []"
              :limit="5"
              @update:model-value="update('country', $event)"
            />
          </div>

          <!-- Годы — полная ширина -->
          <FilterRange
            title="Годы"
            :model-value="[modelValue.yearFrom || null, modelValue.yearTo || null]"
            @update:model-value="([from, to]) => { update('yearFrom', from); update('yearTo', to) }"
          />

          <!-- Apply -->
          <AppButton class="filter-aside-mobile__apply-btn" @click="$emit('apply'); $emit('close-mobile')">Применить</AppButton>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import FilterAsideContent from './FilterAsideContent.vue'
import FilterCheckboxGroup from '@/components/molecules/FilterCheckboxGroup.vue'
import FilterRange from '@/components/molecules/FilterRange.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({
  modelValue:     { type: Object, default: () => ({}) },
  genres:         { type: Array, default: () => [] },
  countries:      { type: Array, default: () => [] },
  qualityOptions: { type: Array, default: () => [] },
  mobileOpen:     { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue', 'apply', 'close-mobile'])

const ratingOptions = [
  { label: 'Любой рейтинг', value: '0' },
  { label: 'Больше 9',      value: '9' },
  { label: 'Больше 8',      value: '8' },
  { label: 'Больше 7',      value: '7' },
  { label: 'Больше 6',      value: '6' },
]

function update(key, val) {
  emit('update:modelValue', { ...props.modelValue, [key]: val })
}
</script>

<style scoped>
/* ── Desktop aside ── */
.filter-aside {
  width: var(--aside-width);
  flex-shrink: 0;
  display: block;
}
@media (max-width: 768px) { .filter-aside { display: none; } }

/* ── Mobile backdrop ── */
.filter-aside-mobile__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 199;
}

/* ── Mobile panel (bottom sheet) ── */
.filter-aside-mobile {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-height: 92dvh;
  background: var(--color-bg);
  border-radius: 1.25rem 1.25rem 0 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
}

/* ── Header ── */
.filter-aside-mobile__header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem 1.5rem 1rem;
  flex-shrink: 0;
}

.filter-aside-mobile__title {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
}

.filter-aside-mobile__close {
  position: absolute;
  right: 1.25rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: rgba(244, 236, 220, 0.08);
  border: none;
  cursor: pointer;
  color: var(--color-text-primary);
}
.filter-aside-mobile__close:hover { background: rgba(244, 236, 220, 0.14); }

/* ── Scrollable body ── */
.filter-aside-mobile__body {
  overflow-y: auto;
  flex: 1;
  padding: 0.5rem 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* ── 2-column grid ── */
.filter-aside-mobile__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem 1.25rem;
}


/* кнопка применить — full width, фиксированная высота */
:deep(.filter-aside-mobile__apply-btn) {
  width: 100%;
  height: 3.25rem; /* 52px = --btn-height */
  flex-shrink: 0;
}

/* ── Transitions ── */
.filter-slide-enter-active,
.filter-slide-leave-active { transition: transform 0.3s ease; }
.filter-slide-enter-from,
.filter-slide-leave-to  { transform: translateY(100%); }

.filter-fade-enter-active,
.filter-fade-leave-active { transition: opacity 0.3s ease; }
.filter-fade-enter-from,
.filter-fade-leave-to  { opacity: 0; }
</style>
