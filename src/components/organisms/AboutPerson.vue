<template>
  <section class="about-person" :aria-label="person.name">
    <div class="about-person__info">
      <div class="about-person__heading">
        <h1 class="about-person__name">{{ person.name }}</h1>
        <p v-if="person.originalName" class="about-person__original">{{ person.originalName }}</p>
      </div>

      <ul class="about-person__meta">
        <li v-if="person.professions?.length">{{ person.professions.join(' · ') }}</li>
        <li v-if="person.birthDate">{{ formatBirthDate(person.birthDate) }}</li>
        <li v-if="person.birthPlace">{{ person.birthPlace }}</li>
      </ul>

      <p v-if="person.bio" class="about-person__bio">{{ person.bio }}</p>
    </div>

    <div class="about-person__photo-wrap">
      <img
        :src="person.photoUrl || '/placeholder-person.svg'"
        :alt="person.name || ''"
        class="about-person__photo"
      />
    </div>
  </section>
</template>

<script setup>
defineProps({ person: { type: Object, required: true } })

function formatBirthDate(raw) {
  if (!raw) return ''
  const date = new Date(raw)
  if (isNaN(date)) return raw
  const day = date.getDate()
  const monthNames = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']
  const month = monthNames[date.getMonth()]
  const year = date.getFullYear()
  const now = new Date()
  let age = now.getFullYear() - year
  if (now.getMonth() < date.getMonth() || (now.getMonth() === date.getMonth() && now.getDate() < day)) age--
  return `${day} ${month} ${year} (${age} ${ageLabel(age)})`
}

function ageLabel(n) {
  const mod = n % 10
  const mod100 = n % 100
  if (mod === 1 && mod100 !== 11) return 'год'
  if (mod >= 2 && mod <= 4 && (mod100 < 10 || mod100 >= 20)) return 'года'
  return 'лет'
}
</script>

<style scoped>
.about-person {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-10);
  background: rgba(244, 236, 220, 0.06);
  border-radius: 1.5rem; /* 24px */
  padding: 2.9375rem 2.5rem; /* 47px 40px */
}

.about-person__info {
  display: flex;
  flex-direction: column;
  gap: 1rem; /* 16px */
  flex: 1;
  min-width: 0;
}

.about-person__heading {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.about-person__name {
  font-family: var(--font-heading);
  font-weight: var(--fw-medium);
  font-size: clamp(2.5rem, 6vw, 4.5rem); /* 72px max */
  line-height: 1;
  letter-spacing: -0.029em; /* -2.08px at 72px */
  color: var(--color-text-primary);
}

.about-person__original {
  font-family: var(--font-body);
  font-weight: var(--fw-regular);
  font-size: clamp(1rem, 2vw, 1.5rem); /* 24px max */
  line-height: 1.25;
  color: #cfc6b2; /* soft amber */
}

.about-person__meta {
  display: flex;
  flex-direction: column;
  gap: 0.75rem; /* 12px */
  list-style: none;
  padding-top: 0.5rem; /* 8px */
  font-size: 0.875rem; /* 14px */
  line-height: 1.5;
  color: var(--color-text-primary);
}

.about-person__bio {
  font-size: var(--fs-base);
  line-height: 1.6;
  color: var(--color-text-secondary);
  max-width: 38rem;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.about-person__photo-wrap {
  flex-shrink: 0;
  width: clamp(10rem, 22vw, 24rem); /* 384px max */
  border-radius: var(--radius-lg);
  overflow: hidden;
  align-self: stretch;
}
.about-person__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

@media (max-width: 768px) {
  .about-person {
    flex-direction: column;
    padding: 1.5rem;
    gap: 1.25rem;
  }
  .about-person__photo-wrap {
    width: 100%;
    max-height: 20rem;
    align-self: auto;
  }
}
</style>
