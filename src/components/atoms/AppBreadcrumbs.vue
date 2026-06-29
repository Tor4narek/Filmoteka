<template>
  <nav aria-label="Хлебные крошки">
    <ol class="breadcrumbs">
      <li
        v-for="(item, i) in items"
        :key="i"
        class="breadcrumbs__item"
      >
        <router-link
          v-if="item.to && i < items.length - 1"
          :to="item.to"
          class="breadcrumbs__link"
        >{{ item.label }}</router-link>
        <span v-else class="breadcrumbs__current" aria-current="page">
          {{ item.label }}
        </span>
        <span v-if="i < items.length - 1" class="breadcrumbs__sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    // [{ label: String, to?: String }]
  },
})
</script>

<style scoped>
.breadcrumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.breadcrumbs__item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.breadcrumbs__link {
  font-size: var(--fs-sm);
  color: var(--color-text-secondary);
  transition: color var(--transition);
}
.breadcrumbs__link:hover { color: var(--color-text-primary); }

.breadcrumbs__current {
  font-size: var(--fs-sm);
  color: var(--color-text-primary);
}

.breadcrumbs__sep {
  font-size: var(--fs-sm);
  color: var(--color-text-disabled);
}
</style>
