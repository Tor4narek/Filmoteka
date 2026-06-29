<template>
  <div class="auth-page">
    <AppHeader />
    <main class="auth-page__main">
      <LoginForm mode="register" />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import LoginForm from '@/components/organisms/LoginForm.vue'
</script>

<style scoped>
.auth-page { display: flex; flex-direction: column; min-height: 100dvh; }
.auth-page__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--sp-10) var(--page-padding-x-sm);
}
</style>
