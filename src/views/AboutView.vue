<template>
  <div class="about-page">
    <AppHeader />
    <main>
      <section class="about-page__hero">
        <div class="about-page__hero-content">
          <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'О сервисе' }]" />
          <p class="text-h4">О сервисе</p>
          <h1 class="text-h1 about-page__hero-title">Личная коллекция кино</h1>
          <p class="text-body about-page__hero-desc">
            Фильмотека — это личная коллекция кино. Без бесконечной ленты и шумных рекомендаций:
            только то, что вы выбрали, отметили и хотите пересмотреть.
          </p>
        </div>
      </section>

      <div class="about-page__body">
        <section class="about-page__section" aria-labelledby="about-mission">
          <h2 id="about-mission" class="text-h2 about-page__section-title">О нас</h2>
          <div class="about-page__two-col">
            <p class="text-body">Мы верим, что хорошее кино заслуживает личного места. Filmoteka помогает вам собрать свой список — не тот, который рекомендует алгоритм, а тот, который нравится именно вам.</p>
            <p class="text-body">Никакой рекламы, никаких навязанных лент. Только ваши фильмы, ваши оценки и ваши комментарии.</p>
          </div>
        </section>

        <section class="about-page__stats" aria-label="Статистика">
          <div class="about-page__stat" v-for="s in stats" :key="s.label">
            <span class="about-page__stat-count">{{ s.count }}</span>
            <span class="about-page__stat-label">{{ s.label }}</span>
          </div>
        </section>

        <section class="about-page__section" aria-labelledby="about-how">
          <h2 id="about-how" class="text-h2 about-page__section-title">Как это работает</h2>
          <ol class="about-page__steps">
            <li class="about-page__step" v-for="(step, i) in steps" :key="i">
              <span class="about-page__step-num">{{ i + 1 }}</span>
              <h3 class="about-page__step-title">{{ step.title }}</h3>
              <p class="about-page__step-desc text-body">{{ step.desc }}</p>
            </li>
          </ol>
        </section>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'

const stats = [
  { count: '100 000+', label: 'Фильмов и сериалов' },
  { count: '50 000+', label: 'Пользователей' },
  { count: '1 000 000+', label: 'Комментариев' },
]

const steps = [
  { title: 'Найдите фильм', desc: 'Используйте поиск или каталог с фильтрами по жанру, году и рейтингу.' },
  { title: 'Добавьте в коллекцию', desc: 'Отметьте фильм как избранное или добавьте в список «Буду смотреть».' },
  { title: 'Оставьте отзыв', desc: 'Поделитесь впечатлениями в комментариях.' },
]
</script>

<style scoped>
.about-page { display: flex; flex-direction: column; min-height: 100dvh; }

.about-page__hero {
  background: var(--color-surface-glass);
  border-bottom: 1px solid var(--color-border);
}
.about-page__hero-content {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-8) var(--page-padding-x) var(--sp-10);
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}
.about-page__hero-title { color: var(--color-text-primary); }
.about-page__hero-desc { max-width: 45rem; }

.about-page__body {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-12) var(--page-padding-x);
  display: flex;
  flex-direction: column;
  gap: var(--sp-16);
}

.about-page__section { display: flex; flex-direction: column; gap: var(--sp-6); }
.about-page__section-title { color: var(--color-text-primary); }
.about-page__two-col { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-8); }

.about-page__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--sp-6);
}
.about-page__stat {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: var(--sp-8);
}
.about-page__stat-count { font-size: clamp(1.5rem, 3vw, 2.5rem); font-weight: var(--fw-semibold); color: var(--color-accent); }
.about-page__stat-label { font-size: var(--fs-sm); color: var(--color-text-secondary); }

.about-page__steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--sp-8); list-style: none; }
.about-page__step { display: flex; flex-direction: column; gap: var(--sp-3); }
.about-page__step-num {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--color-surface-glass-10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--fs-xl);
  font-weight: var(--fw-semibold);
  color: var(--color-accent);
}
.about-page__step-title { font-size: var(--fs-lg); font-weight: var(--fw-semibold); color: var(--color-text-primary); }

@media (max-width: 768px) {
  .about-page__hero-content { padding: var(--sp-6) var(--page-padding-x-sm); }
  .about-page__body { padding: var(--sp-8) var(--page-padding-x-sm); }
  .about-page__two-col, .about-page__stats, .about-page__steps { grid-template-columns: 1fr; }
}
</style>
