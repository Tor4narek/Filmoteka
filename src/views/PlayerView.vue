<template>
  <div class="player-page">
    <header class="player-page__bar">
      <router-link :to="backLink" class="player-page__back" aria-label="Назад">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        <span class="player-page__back-label">{{ film?.title || 'Назад' }}</span>
      </router-link>
    </header>

    <div class="player-page__wrap">
      <iframe
        :src="iframeSrc"
        class="player-page__iframe"
        allowfullscreen
        allow="autoplay; fullscreen"
        frameborder="0"
        scrolling="no"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { filmsApi } from '@/api/films'
import { usersApi } from '@/api/users'
import { useAuthStore } from '@/stores/auth'
import { playerUrl } from '@/api/stream'

const props = defineProps({
  id:   { type: String, required: true },
  type: { type: String, default: 'film' },
})

const auth = useAuthStore()
const film = ref(null)

const backLink   = computed(() => props.type === 'serial' ? `/serials/${props.id}` : `/films/${props.id}`)
const iframeSrc  = computed(() => playerUrl(props.id, props.type))

onMounted(() => {
  if (auth.isAuthenticated) usersApi.addHistory(props.id).catch(() => {})
  filmsApi.getById(props.id).then(r => { film.value = r.data }).catch(() => {})
})
</script>

<style scoped>
.player-page {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: #000;
  color: var(--color-text-primary);
}

.player-page__bar {
  display: flex;
  align-items: center;
  padding: var(--sp-3) var(--sp-5);
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
  flex-shrink: 0;
}

.player-page__back {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  color: var(--color-text-primary);
  text-decoration: none;
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  opacity: 0.85;
  transition: opacity var(--transition);
}
.player-page__back:hover { opacity: 1; }
.player-page__back-label {
  max-width: 40ch;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.player-page__wrap {
  flex: 1;
  display: flex;
}

.player-page__iframe {
  width: 100%;
  height: 100%;
  min-height: calc(100dvh - 3rem);
  border: none;
  display: block;
}

@media (max-width: 768px) {
  .player-page__bar { padding: var(--sp-2) var(--sp-4); }
  .player-page__back-label { max-width: 24ch; }
}
</style>
