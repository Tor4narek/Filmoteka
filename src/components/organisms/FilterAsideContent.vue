<template>
  <div class="filter-content">
    <div class="filter-content__bg">
      <h2 class="filter-content__title text-h2">Фильтры</h2>

      <FilterCheckboxGroup
        title="Жанр"
        :options="genres.map(g => ({ label: g.name || g, value: g.id || g }))"
        :model-value="modelValue.genre || []"
        @update:model-value="update('genre', $event)"
      />

      <FilterCheckboxGroup
        title="Страна"
        :options="countries.map(c => ({ label: c.name || c, value: c.id || c }))"
        :model-value="modelValue.country || []"
        @update:model-value="update('country', $event)"
      />

      <FilterRange
        title="Годы"
        :model-value="[modelValue.yearFrom || null, modelValue.yearTo || null]"
        @update:model-value="([from, to]) => { update('yearFrom', from); update('yearTo', to) }"
      />

      <FilterCheckboxGroup
        title="Рейтинг"
        :options="ratingOptions"
        :model-value="modelValue.ratingMin ? [String(modelValue.ratingMin)] : []"
        :limit="5"
        @update:model-value="update('ratingMin', $event[$event.length - 1] ? Number($event[$event.length - 1]) : null)"
      />

      <FilterCheckboxGroup
        title="Дополнительно"
        :options="qualityOptions.map(q => ({ label: q.label, value: q.id }))"
        :model-value="modelValue.quality || []"
        :limit="5"
        @update:model-value="update('quality', $event)"
      />

      <AppButton variant="ghost" class="filter-content__apply" @click="$emit('apply')">
        Применить
      </AppButton>
    </div>
  </div>
</template>

<script setup>
import FilterCheckboxGroup from '@/components/molecules/FilterCheckboxGroup.vue'
import FilterRange from '@/components/molecules/FilterRange.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({
  modelValue:     { type: Object, default: () => ({}) },
  genres:         { type: Array, default: () => [] },
  countries:      { type: Array, default: () => [] },
  qualityOptions: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:modelValue', 'apply'])

const ratingOptions = [
  { label: 'Любой рейтинг', value: '0' },
  { label: 'Больше 9', value: '9' },
  { label: 'Больше 8', value: '8' },
  { label: 'Больше 7', value: '7' },
  { label: 'Больше 6', value: '6' },
]

function update(key, val) {
  emit('update:modelValue', { ...props.modelValue, [key]: val })
}
</script>

<style scoped>
.filter-content__bg {
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: var(--sp-8);
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
}

.filter-content__title { color: var(--color-text-primary); }

.filter-content__apply { width: 100%; }
</style>
