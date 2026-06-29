<template>
  <Teleport to="body">
    <Transition name="burger-fade">
      <div v-if="open" class="burger-menu__backdrop" @click="$emit('close')" />
    </Transition>
    <Transition name="burger-slide">
      <div
        v-if="open"
        class="burger-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Меню навигации"
      >
        <!-- Header -->
        <div class="burger-menu__header">
          <span class="burger-menu__logo">Фильмотека</span>
          <button
            type="button"
            class="burger-menu__close"
            aria-label="Закрыть меню"
            @click="$emit('close')"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m2 2 12 12M14 2 2 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="burger-menu__body">
          <!-- Search -->
          <router-link to="/search" class="burger-menu__search" @click="$emit('close')">
            <svg class="burger-menu__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <span class="burger-menu__search-placeholder">Найти фильм, сериал или актёра</span>
          </router-link>

          <!-- Nav links -->
          <nav class="burger-menu__nav" aria-label="Мобильная навигация">
            <router-link to="/" class="burger-menu__nav-item burger-menu__nav-item--home" @click="$emit('close')">
              <span>Главная</span>
            </router-link>
            <router-link
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="burger-menu__nav-item"
              @click="$emit('close')"
            >
              <span>{{ link.label }}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </router-link>
          </nav>

          <!-- Action buttons -->
          <div class="burger-menu__actions">
            <template v-if="isAuthenticated">
              <router-link :to="`/users/${user?.id}`" class="burger-menu__action" @click="$emit('close')">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <span>Профиль</span>
              </router-link>
              <router-link to="/favorites" class="burger-menu__action" @click="$emit('close')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span>Избранное</span>
              </router-link>
            </template>
            <template v-else>
              <router-link to="/login" class="burger-menu__action" @click="$emit('close')">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <span>Войти</span>
              </router-link>
              <router-link to="/register" class="burger-menu__action" @click="$emit('close')">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
                </svg>
                <span>Регистрация</span>
              </router-link>
            </template>
          </div>

          <!-- Footer links -->
          <div class="burger-menu__footer">
            <router-link to="/about" class="burger-menu__footer-link" @click="$emit('close')">О Фильмотеке</router-link>
            <router-link to="/support" class="burger-menu__footer-link" @click="$emit('close')">Поддержка</router-link>
            <button
              v-if="isAuthenticated"
              type="button"
              class="burger-menu__footer-link burger-menu__footer-link--exit"
              @click="handleLogout"
            >Выйти</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

defineProps({ open: { type: Boolean, default: false } })
const emit = defineEmits(['close'])

const router = useRouter()
const authStore = useAuthStore()
const { isAuthenticated, user } = storeToRefs(authStore)

const navLinks = [
  { label: 'Фильмы',      to: '/films' },
  { label: 'Сериалы',     to: '/serials' },
  { label: 'Мультфильмы', to: '/cartoons' },
]

function handleLogout() {
  authStore.logout()
  emit('close')
  router.push('/')
}
</script>

<style scoped>
/* ── Overlay ── */
.burger-menu__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 199;
}

/* ── Panel ── */
.burger-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(24.375rem, 100vw); /* 390px */
  height: 100dvh;
  background: var(--color-bg);
  z-index: 200;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

/* ── Header ── */
.burger-menu__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.125rem;
  height: 3.5rem; /* 56px */
  flex-shrink: 0;
}

.burger-menu__logo {
  font-family: var(--font-heading);
  font-size: 1.375rem; /* 22px */
  font-weight: 400;
  line-height: 1.2;
  color: var(--color-text-primary);
}

.burger-menu__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-pill);
  background: rgba(244, 236, 220, 0.06);
  border: none;
  cursor: pointer;
  color: var(--color-text-primary);
  flex-shrink: 0;
}
.burger-menu__close:hover { background: rgba(244, 236, 220, 0.12); }

/* ── Body ── */
.burger-menu__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0.875rem 1.25rem 2rem;
  gap: 0;
}

/* ── Search ── */
.burger-menu__search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 3rem; /* 48px */
  border-radius: var(--radius-pill);
  background: rgba(244, 236, 220, 0.05);
  border: 1px solid rgba(244, 236, 220, 0.08);
  padding: 0 1.125rem;
  margin-bottom: 1.5rem;
  text-decoration: none;
  transition: background var(--transition);
}
.burger-menu__search:hover { background: rgba(244, 236, 220, 0.08); }

.burger-menu__search-icon { color: #8b8475; flex-shrink: 0; }

.burger-menu__search-placeholder {
  font-family: var(--font-body);
  font-size: 0.8125rem; /* 13px */
  color: #8b8475;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Nav ── */
.burger-menu__nav { display: flex; flex-direction: column; }

.burger-menu__nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(244, 236, 220, 0.06);
  font-family: var(--font-heading);
  font-size: 1.75rem; /* 28px */
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  text-decoration: none;
  min-height: 3.8125rem; /* 61px */
  transition: opacity var(--transition);
}
.burger-menu__nav-item:hover { opacity: 0.8; }

.burger-menu__nav-item--home {
  opacity: 0.5;
  min-height: auto;
  padding: 0.5rem 0;
}
.burger-menu__nav-item--home:hover { opacity: 0.7; }

/* ── Actions ── */
.burger-menu__actions {
  display: flex;
  gap: 0.625rem;
  justify-content: center;
  margin-top: 2.25rem;
  margin-bottom: 0;
}

.burger-menu__action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 3.25rem; /* 52px */
  padding: 0 1.75rem;
  border-radius: 0.75rem; /* 12px */
  background: rgba(244, 236, 220, 0.1);
  backdrop-filter: blur(6px);
  border: none;
  font-family: var(--font-body);
  font-size: 0.9375rem; /* 15px */
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  text-decoration: none;
  cursor: pointer;
  transition: background var(--transition);
}
.burger-menu__action:hover { background: rgba(244, 236, 220, 0.16); }

/* ── Footer links ── */
.burger-menu__footer {
  display: flex;
  flex-direction: column;
  gap: 2.1875rem; /* ~35px between lines */
  margin-top: auto;
  padding-top: 2rem;
}

.burger-menu__footer-link {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: #8b8475;
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: left;
  transition: color var(--transition);
}
.burger-menu__footer-link:hover { color: var(--color-text-secondary); }

.burger-menu__footer-link--exit { color: #d97657; }
.burger-menu__footer-link--exit:hover { color: #e8855e; }

/* ── Transitions ── */
.burger-slide-enter-active,
.burger-slide-leave-active { transition: transform 0.3s ease; }
.burger-slide-enter-from,
.burger-slide-leave-to  { transform: translateX(100%); }

.burger-fade-enter-active,
.burger-fade-leave-active { transition: opacity 0.3s ease; }
.burger-fade-enter-from,
.burger-fade-leave-to  { opacity: 0; }
</style>
