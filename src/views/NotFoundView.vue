<template>
  <div class="not-found">
    <AppHeader />
    <main class="not-found__main">
      <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: '404' }]" class="not-found__crumbs" />
      <div class="not-found__content">
        <p class="text-h4">Страница не найдена</p>
        <h1 class="not-found__code">404</h1>
        <p class="text-h1-sub not-found__subtitle">Что-то пошло не так</p>
        <p class="text-body not-found__desc">
          Страница удалена, переехала или никогда не выходила в прокат.
          Вернитесь на главную или найдите нужный фильм.
        </p>
        <AppButton variant="primary" tag="router-link" to="/">
          На главную
        </AppButton>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import AppButton from '@/components/atoms/AppButton.vue'
</script>

<style scoped>
.not-found { display: flex; flex-direction: column; min-height: 100dvh; }
.not-found__main { flex: 1; display: flex; flex-direction: column; align-items: center; }
.not-found__crumbs { align-self: flex-start; padding: var(--sp-5) var(--page-padding-x); }
.not-found__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--sp-4);
  padding: var(--sp-8) var(--page-padding-x-sm);
  max-width: 30rem;
}
.not-found__code {
  font-size: clamp(5rem, 15vw, 8rem);
  font-weight: var(--fw-semibold);
  color: var(--color-accent);
  line-height: 1;
}
.not-found__subtitle { color: var(--color-text-primary); }
.not-found__desc { color: var(--color-text-secondary); }
</style>
