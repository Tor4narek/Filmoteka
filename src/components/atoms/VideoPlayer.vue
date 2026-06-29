<template>
  <div class="vplayer" :class="{ 'vplayer--loading': state.loading, 'vplayer--error': state.error }">
    <video
      ref="videoEl"
      class="vplayer__video"
      :poster="poster"
      playsinline
      @click="togglePlay"
      @dblclick="toggleFullscreen"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onMeta"
      @waiting="state.loading = true"
      @playing="state.loading = false"
      @ended="state.ended = true"
      @volumechange="onVolumeChange"
    />

    <!-- Spinner -->
    <div v-if="state.loading && !state.error" class="vplayer__spinner" aria-hidden="true">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="17" stroke="rgba(255,255,255,0.15)" stroke-width="3"/>
        <path d="M20 3 A17 17 0 0 1 37 20" stroke="white" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Error -->
    <div v-if="state.error" class="vplayer__error">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16.5" r="0.5" fill="white"/>
      </svg>
      <p>{{ state.error }}</p>
      <button class="vplayer__err-btn" @click="reload">Повторить</button>
    </div>

    <!-- Controls -->
    <div v-if="!state.error" class="vplayer__controls" :class="{ 'vplayer__controls--hidden': state.controlsHidden && state.playing }">
      <!-- Progress bar -->
      <div class="vplayer__progress" @click="seek" @mousemove="onProgressHover" @mouseleave="state.hoverTime = null">
        <div class="vplayer__progress-bg" />
        <div class="vplayer__progress-filled" :style="{ width: progressPct + '%' }" />
        <div class="vplayer__progress-thumb" :style="{ left: progressPct + '%' }" />
        <div v-if="state.hoverTime !== null" class="vplayer__progress-tooltip" :style="{ left: hoverPct + '%' }">
          {{ formatTime(state.hoverTime) }}
        </div>
      </div>

      <div class="vplayer__bar">
        <!-- Left group -->
        <div class="vplayer__bar-left">
          <button class="vplayer__btn" :aria-label="state.playing ? 'Пауза' : 'Воспроизвести'" @click="togglePlay">
            <!-- Play -->
            <svg v-if="!state.playing" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            <!-- Pause -->
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          </button>

          <!-- Volume -->
          <button class="vplayer__btn" :aria-label="state.muted ? 'Включить звук' : 'Выключить звук'" @click="toggleMute">
            <svg v-if="state.muted || state.volume === 0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
            <svg v-else-if="state.volume < 0.5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          </button>
          <input
            v-if="!isMobile"
            type="range" min="0" max="1" step="0.02"
            class="vplayer__volume"
            :value="state.muted ? 0 : state.volume"
            @input="setVolume($event.target.value)"
            aria-label="Громкость"
          />

          <span class="vplayer__time">{{ formatTime(state.currentTime) }} / {{ formatTime(state.duration) }}</span>
        </div>

        <!-- Right group -->
        <div class="vplayer__bar-right">
          <!-- Quality selector -->
          <select
            v-if="qualities.length > 1"
            class="vplayer__quality"
            :value="state.qualityIdx"
            @change="setQuality($event.target.value)"
            aria-label="Качество"
          >
            <option v-for="(q, i) in qualities" :key="i" :value="i">{{ q.label }}</option>
          </select>

          <!-- Fullscreen -->
          <button class="vplayer__btn" :aria-label="state.fullscreen ? 'Выйти из полноэкранного' : 'Полный экран'" @click="toggleFullscreen">
            <svg v-if="!state.fullscreen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="10" y1="14" x2="3" y2="21"/><line x1="21" y1="3" x2="14" y2="10"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'

let HlsLib = null
async function getHls() {
  if (!HlsLib) HlsLib = (await import('hls.js')).default
  return HlsLib
}

const props = defineProps({
  src:    { type: String, default: null }, // m3u8 или mp4 URL
  poster: { type: String, default: null },
  autoplay: { type: Boolean, default: false },
})

const emit = defineEmits(['error', 'ready'])

const videoEl = ref(null)
let hls = null
let hideTimer = null

const state = reactive({
  playing: false,
  loading: true,
  error: null,
  currentTime: 0,
  duration: 0,
  volume: 1,
  muted: false,
  fullscreen: false,
  controlsHidden: false,
  hoverTime: null,
  hoverX: 0,
  qualityIdx: -1, // -1 = auto
  ended: false,
})

const qualities = ref([]) // [{ label, height }]

const isMobile = computed(() => window.innerWidth < 640)
const progressPct = computed(() => state.duration ? (state.currentTime / state.duration) * 100 : 0)
const hoverPct = computed(() => state.duration ? (state.hoverTime / state.duration) * 100 : 0)

// ── HLS init ──
async function initHls(src) {
  destroyHls()
  state.error = null
  state.loading = true

  if (!src) return

  const video = videoEl.value
  if (!video) return

  const Hls = await getHls()

  if (Hls.isSupported()) {
    hls = new Hls({ enableWorker: true, lowLatencyMode: false })
    hls.loadSource(src)
    hls.attachMedia(video)

    hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
      qualities.value = [
        { label: 'Авто', height: -1 },
        ...data.levels.map(l => ({ label: `${l.height}p`, height: l.height })).reverse(),
      ]
      state.loading = false
      emit('ready')
      if (props.autoplay) video.play().catch(() => {})
    })

    hls.on(Hls.Events.ERROR, (_, data) => {
      if (data.fatal) {
        state.error = 'Ошибка загрузки видео'
        emit('error', data)
      }
    })
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    // Safari native HLS
    video.src = src
    video.addEventListener('loadedmetadata', () => {
      state.loading = false
      emit('ready')
      if (props.autoplay) video.play().catch(() => {})
    }, { once: true })
  } else {
    state.error = 'HLS не поддерживается вашим браузером'
    emit('error', { message: state.error })
  }
}

function destroyHls() {
  if (hls) { hls.destroy(); hls = null }
  if (videoEl.value) videoEl.value.src = ''
  qualities.value = []
}

function reload() {
  state.error = null
  initHls(props.src)
}

// ── Controls ──
function togglePlay() {
  const v = videoEl.value
  if (!v) return
  if (state.ended) { v.currentTime = 0; state.ended = false }
  state.playing ? v.pause() : v.play()
  state.playing = !state.playing
  showControls()
}

function toggleMute() {
  const v = videoEl.value
  if (!v) return
  v.muted = !v.muted
}
function setVolume(val) {
  const v = videoEl.value
  if (!v) return
  v.volume = Number(val)
  v.muted = Number(val) === 0
}
function toggleFullscreen() {
  const el = videoEl.value?.closest('.vplayer')
  if (!el) return
  if (!document.fullscreenElement) el.requestFullscreen()
  else document.exitFullscreen()
}

function seek(e) {
  const v = videoEl.value
  if (!v || !state.duration) return
  const rect = e.currentTarget.getBoundingClientRect()
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
  v.currentTime = pct * state.duration
}
function onProgressHover(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
  state.hoverTime = pct * state.duration
}

function setQuality(idx) {
  if (!hls) return
  idx = Number(idx)
  state.qualityIdx = idx
  hls.currentLevel = idx === 0 ? -1 : idx - 1
}

function onTimeUpdate() { state.currentTime = videoEl.value?.currentTime || 0 }
function onMeta() { state.duration = videoEl.value?.duration || 0 }
function onVolumeChange() {
  const v = videoEl.value
  if (!v) return
  state.volume = v.volume
  state.muted = v.muted
}

// Controls auto-hide
function showControls() {
  state.controlsHidden = false
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => { state.controlsHidden = true }, 3000)
}
function onMouseMove() { showControls() }

function onFullscreenChange() {
  state.fullscreen = !!document.fullscreenElement
}

// Keyboard shortcuts
function onKeydown(e) {
  if (!videoEl.value) return
  const v = videoEl.value
  switch (e.code) {
    case 'Space': e.preventDefault(); togglePlay(); break
    case 'ArrowLeft': v.currentTime = Math.max(0, v.currentTime - 10); break
    case 'ArrowRight': v.currentTime = Math.min(state.duration, v.currentTime + 10); break
    case 'ArrowUp': setVolume(Math.min(1, state.volume + 0.1)); break
    case 'ArrowDown': setVolume(Math.max(0, state.volume - 0.1)); break
    case 'KeyF': toggleFullscreen(); break
    case 'KeyM': toggleMute(); break
  }
}

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00'
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = Math.floor(s % 60)
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
  return `${m}:${String(sec).padStart(2,'0')}`
}

watch(() => props.src, (src) => { if (src) initHls(src) })

onMounted(() => {
  const el = videoEl.value?.closest('.vplayer')
  el?.addEventListener('mousemove', onMouseMove)
  document.addEventListener('fullscreenchange', onFullscreenChange)
  document.addEventListener('keydown', onKeydown)
  if (props.src) initHls(props.src)
})

onUnmounted(() => {
  destroyHls()
  clearTimeout(hideTimer)
  const el = videoEl.value?.closest('.vplayer')
  el?.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.vplayer {
  position: relative;
  width: 100%;
  background: #000;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  user-select: none;
}

.vplayer__video {
  width: 100%;
  height: 100%;
  display: block;
  cursor: pointer;
}

/* Spinner */
.vplayer__spinner {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.vplayer__spinner svg { animation: spin 0.9s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* Error */
.vplayer__error {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: rgba(255,255,255,0.85);
  font-size: 0.9375rem;
  text-align: center;
  padding: 1rem;
}
.vplayer__err-btn {
  padding: 0.5rem 1.25rem;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 6px;
  color: #fff;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s;
}
.vplayer__err-btn:hover { background: rgba(255,255,255,0.25); }

/* Controls */
.vplayer__controls {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0 0.75rem 0.75rem;
  background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%);
  transition: opacity 0.25s;
}
.vplayer__controls--hidden { opacity: 0; pointer-events: none; }
.vplayer:fullscreen .vplayer__controls--hidden { opacity: 0; pointer-events: none; }

/* Progress bar */
.vplayer__progress {
  position: relative;
  height: 1.5rem;
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-bottom: 0.25rem;
}
.vplayer__progress-bg,
.vplayer__progress-filled {
  position: absolute;
  height: 3px;
  border-radius: 3px;
  pointer-events: none;
}
.vplayer__progress-bg { width: 100%; background: rgba(255,255,255,0.25); }
.vplayer__progress-filled { background: var(--color-accent, #e85d2b); left: 0; }
.vplayer__progress-thumb {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  transform: translateX(-50%);
  pointer-events: none;
  transition: transform 0.1s;
}
.vplayer__progress:hover .vplayer__progress-thumb { transform: translateX(-50%) scale(1.3); }
.vplayer__progress-tooltip {
  position: absolute;
  bottom: 1.75rem;
  transform: translateX(-50%);
  background: rgba(0,0,0,0.8);
  color: #fff;
  font-size: 0.75rem;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
}

/* Bottom bar */
.vplayer__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.vplayer__bar-left,
.vplayer__bar-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.vplayer__btn {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.15s;
  flex-shrink: 0;
}
.vplayer__btn:hover { background: rgba(255,255,255,0.15); }

.vplayer__volume {
  width: 5rem;
  accent-color: var(--color-accent, #e85d2b);
  cursor: pointer;
}

.vplayer__time {
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.85);
  white-space: nowrap;
}

.vplayer__quality {
  background: rgba(0,0,0,0.6);
  border: 1px solid rgba(255,255,255,0.25);
  color: #fff;
  font-size: 0.75rem;
  border-radius: 4px;
  padding: 2px 4px;
  cursor: pointer;
}
</style>
