<template>
  <div class="user-page">
    <AppHeader />
    <main class="user-page__main">
      <div class="user-page__container">
        <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: user?.name || 'Профиль' }]" />
        <AboutUser v-if="user" :user="user">
          <template v-if="isOwnPage" #actions>
            <AppButton variant="secondary" tag="router-link" to="/settings">
              <template #icon>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </template>
              Редактировать
            </AppButton>
          </template>
        </AboutUser>
        <div v-if="user" class="user-page__collection">
          <SwitchTabs
            v-model="activeTab"
            :tabs="[{ label: 'Избранное', value: 'favorites' }, { label: 'История просмотра', value: 'watchlist' }]"
            aria-label="Коллекция"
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
import { storeToRefs } from 'pinia'
import { usersApi } from '@/api/users'
import { useAuthStore } from '@/stores/auth'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import AboutUser from '@/components/organisms/AboutUser.vue'
import SwitchTabs from '@/components/molecules/SwitchTabs.vue'
import FilmsGrid from '@/components/organisms/FilmsGrid.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({ id: { type: String, default: null } })

const { user: authUser } = storeToRefs(useAuthStore())
const user = ref(null)
const films = ref([])
const activeTab = ref('favorites')
const page = ref(1)
const loading = ref(false)
const hasMore = ref(false)

const userId = computed(() => props.id || authUser.value?.id)
const isOwnPage = computed(() => authUser.value?.id === userId.value)

async function loadFilms(reset = false) {
  if (!userId.value) return
  if (reset) { page.value = 1; films.value = [] }
  loading.value = true
  const fn = activeTab.value === 'favorites' ? usersApi.getFavorites : usersApi.getWatchlist
  const res = await fn(userId.value, { page: page.value, limit: 20 }).catch(() => null)
  if (res) {
    films.value = reset ? res.data.data : [...films.value, ...res.data.data]
    hasMore.value = res.data.meta.page < res.data.meta.totalPages
  }
  loading.value = false
}

async function loadMore() { page.value++; await loadFilms(false) }

onMounted(async () => {
  if (!userId.value) return
  const res = await usersApi.getById(userId.value).catch(() => null)
  user.value = res?.data || (isOwnPage.value ? authUser.value : null)
  loadFilms(true)
})
watch(activeTab, () => loadFilms(true))
</script>

<style scoped>
.user-page { display: flex; flex-direction: column; min-height: 100dvh; }
.user-page__main { flex: 1; }
.user-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
}
.user-page__collection { display: flex; flex-direction: column; gap: var(--sp-6); }
@media (max-width: 768px) {
  .user-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); }
}
</style>
