<template>
  <header class="app-header" :class="{ 'app-header--transparent': transparent }">
    <div class="app-header__inner">
      <div class="app-header__left">
        <router-link to="/" class="app-header__logo text-display" aria-label="Фильмотека — на главную">
          Фильмотека
        </router-link>
        <nav class="app-header__nav" aria-label="Основная навигация">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="app-header__nav-link text-nav"
            :class="{ 'app-header__nav-link--active': $route.path === link.to }"
          >{{ link.label }}</router-link>
        </nav>
      </div>

      <div class="app-header__right">
        <SearchBar v-model="searchQuery" class="app-header__search" />
        <div class="app-header__actions">
          <router-link
            to="/search"
            class="app-header__action-btn app-header__search-icon"
            aria-label="Поиск"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5"/>
              <path d="m13 13 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </router-link>
          <router-link
            :to="isAuthenticated ? '/favorites' : '/login'"
            class="app-header__action-btn"
            aria-label="Избранное"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </router-link>
          <router-link
            :to="isAuthenticated ? `/users/${user?.id}` : '/login'"
            class="app-header__action-btn"
            aria-label="Профиль"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </router-link>
          <!-- Burger — присутствует и на десктопе, и на мобилке -->
          <button
            class="app-header__burger app-header__action-btn"
            type="button"
            :aria-expanded="burgerOpen"
            aria-label="Меню"
            @click="burgerOpen = !burgerOpen"
          >
            <span class="app-header__burger-line" />
            <span class="app-header__burger-line" />
            <span class="app-header__burger-line" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile burger menu -->
    <BurgerMenu :open="burgerOpen" @close="burgerOpen = false" />
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import SearchBar from '@/components/molecules/SearchBar.vue'
import BurgerMenu from '@/components/organisms/BurgerMenu.vue'

defineProps({
  transparent: { type: Boolean, default: false },
})

const { isAuthenticated, user } = storeToRefs(useAuthStore())
const searchQuery = ref('')
const burgerOpen = ref(false)

const navLinks = [
  { label: 'Главная',      to: '/' },
  { label: 'Фильмы',      to: '/films' },
  { label: 'Сериалы',     to: '/serials' },
  { label: 'Мультфильмы', to: '/cartoons' },
]
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: var(--header-height);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-surface-glass);
}
.app-header--transparent {
  background: transparent;
  border-bottom-color: transparent;
}

.app-header__inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--page-padding-x);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-8);
}

.app-header__left {
  display: flex;
  align-items: center;
  gap: 5rem;
  flex-shrink: 0;
}

.app-header__logo {
  color: var(--color-text-primary);
  text-decoration: none;
  opacity: 1;
  white-space: nowrap;
}

.app-header__nav {
  display: flex;
  gap: 1.75rem;
  align-items: center;
}

.app-header__nav-link {
  color: var(--color-text-secondary);
  transition: color var(--transition);
  white-space: nowrap;
}
.app-header__nav-link:hover,
.app-header__nav-link--active { color: var(--color-text-primary); }

.app-header__right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.app-header__search { flex: 1; max-width: 20rem; }

.app-header__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.app-header__action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.625rem;
  height: 2.625rem;
  border-radius: var(--radius-pill);
  background: var(--color-surface-glass);
  color: var(--color-text-primary);
  transition: background var(--transition);
}
.app-header__action-btn:hover { background: var(--color-surface-glass-10); }

/* search icon shown only on mobile (desktop has full search bar) */
.app-header__search-icon { display: none; }

.app-header__burger {
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  border: none;
}

.app-header__burger-line {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--color-text-primary);
  border-radius: 2px;
}

/* Mobile */
@media (max-width: 768px) {
  .app-header { height: var(--header-height-sm); }
  .app-header__inner { padding: 0 var(--page-padding-x-sm); }
  .app-header__nav { display: none; }
  .app-header__search { display: none; }
  /* heart + profile hidden on mobile; search icon + burger remain */
  .app-header__actions .app-header__action-btn:not(.app-header__burger):not(.app-header__search-icon) { display: none; }
  .app-header__search-icon { display: flex; }
}
</style>
