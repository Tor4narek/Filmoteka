<template>
  <footer class="app-footer">
    <div class="app-footer__inner">
      <div class="app-footer__brand">
        <router-link to="/" class="text-display app-footer__logo" aria-label="Фильмотека — на главную">
          Фильмотека
        </router-link>
        <p class="app-footer__tagline">Личная коллекция кино.</p>
      </div>

      <div class="app-footer__cols">
        <nav class="app-footer__col" aria-label="Сервис">
          <p class="app-footer__col-title">Сервис</p>
          <router-link to="/about" class="app-footer__link">О Фильмотеке</router-link>
          <a href="#" class="app-footer__link">Подписка</a>
          <router-link to="/login" class="app-footer__link">Личный кабинет</router-link>
        </nav>

        <nav class="app-footer__col" aria-label="Помощь">
          <p class="app-footer__col-title">Помощь</p>
          <router-link to="/support" class="app-footer__link">Поддержка</router-link>
          <a href="#" class="app-footer__link">Договор оферты</a>
          <a href="#" class="app-footer__link">Конфиденциальность</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup></script>

<style scoped>
.app-footer {
  margin-top: auto;
}

.app-footer__inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-10) var(--page-padding-x);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-8);
  flex-wrap: wrap;
}

.app-footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}
.app-footer__logo { color: var(--color-text-primary); }
.app-footer__tagline {
  font-size: var(--fs-sm);
  color: var(--color-text-muted);
}

.app-footer__cols {
  display: flex;
  gap: var(--sp-12);
  flex-wrap: wrap;
}

.app-footer__col {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.app-footer__col-title {
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--color-text-secondary);
  margin-bottom: var(--sp-1);
}

.app-footer__link {
  font-size: var(--fs-sm);
  color: var(--color-text-muted);
  transition: color var(--transition);
}
.app-footer__link:hover { color: var(--color-text-primary); }

@media (max-width: 768px) {
  .app-footer__inner {
    padding: var(--sp-8) var(--page-padding-x-sm);
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-8);
  }
  .app-footer__cols { gap: var(--sp-10); }
}
</style>
