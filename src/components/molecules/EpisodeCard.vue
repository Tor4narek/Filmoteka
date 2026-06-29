<template>
  <router-link :to="to" class="ecard">
    <div class="ecard__thumb">
      <img v-if="thumbnailUrl" :src="thumbnailUrl" :alt="title" class="ecard__img" />
      <div v-else class="ecard__img-placeholder" aria-hidden="true" />
      <div class="ecard__gradient" aria-hidden="true" />
      <span v-if="durationLabel" class="ecard__duration">{{ durationLabel }}</span>
    </div>
    <div class="ecard__info">
      <p class="ecard__title">{{ number }}. {{ title }}</p>
      <p v-if="description" class="ecard__desc">{{ description }}</p>
    </div>
  </router-link>
</template>

<script setup>
const props = defineProps({
  to:           { type: [String, Object], required: true },
  number:       { type: Number, required: true },
  title:        { type: String, required: true },
  description:  { type: String, default: '' },
  thumbnailUrl: { type: String, default: '' },
  duration:     { type: Number, default: 0 }, // minutes
})

function formatDuration(min) {
  if (!min) return ''
  const h = Math.floor(min / 60)
  const m = min % 60
  return h > 0 ? `${h} ч ${m} мин` : `${m} мин`
}

const durationLabel = props.duration ? formatDuration(props.duration) : ''
</script>

<style scoped>
.ecard {
  display: flex;
  flex-direction: column;
  gap: 0.5625rem; /* 9px */
  flex-shrink: 0;
  width: clamp(15rem, 75vw, 18.75rem); /* 300px max */
  text-decoration: none;
  color: inherit;
}

.ecard__thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 400 / 225;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface-glass);
}

.ecard__img,
.ecard__img-placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-lg);
  display: block;
}
.ecard__img-placeholder {
  background: linear-gradient(135deg, var(--color-surface-glass) 30%, rgba(244,236,220,0.03) 100%);
}

.ecard__gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0) 35%, rgba(0,0,0,0.4) 100%);
  border-radius: var(--radius-lg);
  pointer-events: none;
}

.ecard__duration {
  position: absolute;
  bottom: 0.625rem;
  right: 0.75rem;
  font-size: 0.875rem;
  font-weight: var(--fw-semibold);
  color: rgba(255,255,255,0.58);
  text-shadow: 0 2px 12px rgba(0,0,0,0.6);
}

.ecard__info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.ecard__title {
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ecard__desc {
  font-size: 0.75rem; /* 12px */
  color: var(--color-text-muted);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ecard:hover .ecard__img { opacity: 0.85; }
</style>
