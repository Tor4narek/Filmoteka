<template>
  <div class="persona-page">
    <AppHeader />
    <main class="persona-page__main">
      <div class="persona-page__container">
        <AppBreadcrumbs :items="breadcrumbs" />
        <AboutPerson v-if="person" :person="person" />
        <div v-if="person" class="persona-page__filmography">
          <SwitchTabs
            v-model="activeTab"
            :tabs="roleTabs"
            aria-label="Фильмография по роли"
            class="persona-page__tabs"
          />
          <FilmsGrid
            :films="films"
            :loading="loading"
            :has-more="hasMore"
            @load-more="loadMore"
          />
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { personsApi } from '@/api/persons'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import AboutPerson from '@/components/organisms/AboutPerson.vue'
import SwitchTabs from '@/components/molecules/SwitchTabs.vue'
import FilmsGrid from '@/components/organisms/FilmsGrid.vue'

const props = defineProps({ id: { type: String, required: true } })

const person = ref(null)
const films = ref([])
const activeTab = ref('all')
const page = ref(1)
const loading = ref(false)
const hasMore = ref(false)

const roleTabs = [
  { label: 'Всё',       value: 'all' },
  { label: 'Актёр',     value: 'actor' },
  { label: 'Продюсер',  value: 'producer' },
  { label: 'Режиссёр',  value: 'director' },
]

const breadcrumbs = computed(() => [
  { label: 'Главная', to: '/' },
  { label: person.value?.name || 'Персона' },
])

async function loadFilmography(reset = false) {
  if (reset) { page.value = 1; films.value = [] }
  loading.value = true
  const params = { Page: page.value, Limit: 20 }
  if (activeTab.value !== 'all') params.role = activeTab.value
  const res = await personsApi.getFilmography(props.id, params).catch(() => null)
  if (res) {
    const items = res.data?.data ?? res.data?.items ?? []
    films.value = reset ? items : [...films.value, ...items]
    const meta = res.data?.meta ?? {}
    hasMore.value = (meta.page ?? 1) < (meta.totalPages ?? 1)
  }
  loading.value = false
}

async function loadMore() { page.value++; await loadFilmography(false) }

onMounted(async () => {
  const res = await personsApi.getById(props.id).catch(() => null)
  person.value = res?.data || null
  if (person.value) loadFilmography(true)  // не вызываем если persona не найдена
})
watch(activeTab, () => { if (person.value) loadFilmography(true) })
</script>

<style scoped>
.persona-page { display: flex; flex-direction: column; min-height: 100dvh; }
.persona-page__main { flex: 1; }
.persona-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-10);
}
.persona-page__filmography { display: flex; flex-direction: column; gap: var(--sp-6); }

/* Role tabs: pill buttons, no wrapper background — override SwitchTabs defaults */
.persona-page__tabs {
  background: transparent;
  padding: 0;
  width: auto;
}
.persona-page__tabs :deep(.switch-tabs__tab) {
  flex: none;
  height: 3.25rem; /* 52px */
  padding: 0 1.75rem; /* 28px */
  border-radius: var(--radius-md);
  font-size: 0.9375rem; /* 15px */
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
}
.persona-page__tabs :deep(.switch-tabs__tab--active) {
  background: rgba(244, 236, 220, 0.1);
}
.persona-page__tabs :deep(.switch-tabs__tab:hover:not(.switch-tabs__tab--active)) {
  background: rgba(244, 236, 220, 0.05);
}
@media (max-width: 768px) {
  .persona-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); }
}
</style>
