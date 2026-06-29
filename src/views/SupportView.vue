<template>
  <div class="support-page">
    <AppHeader />
    <main class="support-page__main">
      <div class="support-page__container">
        <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'Поддержка' }]" />
        <h1 class="text-h2 support-page__title">Поддержка</h1>
        <form class="support-page__form" novalidate @submit.prevent="submit">
          <AppInput v-model="form.name" label="Имя" placeholder="Ваше имя" :error="errors.name" />
          <AppInput v-model="form.email" label="Email" type="email" placeholder="email@example.com" :error="errors.email" />
          <div class="support-page__textarea-wrap">
            <label for="support-msg" class="support-page__label">Сообщение</label>
            <textarea
              id="support-msg"
              v-model="form.message"
              class="support-page__textarea"
              placeholder="Опишите вашу проблему..."
              rows="6"
              :class="{ 'support-page__textarea--error': errors.message }"
            />
            <span v-if="errors.message" class="support-page__field-error">{{ errors.message }}</span>
          </div>
          <p v-if="serverError" class="support-page__error" role="alert">{{ serverError }}</p>
          <p v-if="success" class="support-page__success" role="status">Сообщение отправлено! Мы ответим на email.</p>
          <AppButton type="submit" variant="primary" :loading="loading">
            Отправить
          </AppButton>
        </form>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { supportApi } from '@/api/support'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import AppInput from '@/components/atoms/AppInput.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: null, email: null, message: null })
const loading = ref(false)
const serverError = ref(null)
const success = ref(false)

function validate() {
  errors.name = form.name.length < 2 ? 'Минимум 2 символа' : null
  errors.email = !form.email.includes('@') ? 'Некорректный email' : null
  errors.message = form.message.length < 10 ? 'Минимум 10 символов' : null
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  if (!validate()) return
  loading.value = true
  serverError.value = null
  success.value = false
  try {
    await supportApi.send(form)
    success.value = true
    Object.assign(form, { name: '', email: '', message: '' })
  } catch (e) {
    serverError.value = e?.response?.data?.message || 'Ошибка отправки'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.support-page { display: flex; flex-direction: column; min-height: 100dvh; }
.support-page__main { flex: 1; }
.support-page__container {
  max-width: 50rem;
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
}
.support-page__title { color: var(--color-text-primary); }
.support-page__form { display: flex; flex-direction: column; gap: var(--sp-4); }
.support-page__label { font-size: var(--fs-base); font-weight: var(--fw-medium); color: var(--color-text-primary); }
.support-page__textarea-wrap { display: flex; flex-direction: column; gap: var(--sp-2); }
.support-page__textarea {
  width: 100%;
  padding: var(--sp-4);
  background: var(--color-surface-glass);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--fs-base);
  color: var(--color-text-primary);
  backdrop-filter: blur(6px);
  resize: vertical;
  min-height: 9rem;
  transition: border-color var(--transition);
}
.support-page__textarea::placeholder { color: var(--color-text-muted); }
.support-page__textarea:focus { border-color: var(--color-accent); outline: none; }
.support-page__textarea--error { border-color: #e05a5a; }
.support-page__field-error { font-size: var(--fs-sm); color: #e05a5a; }
.support-page__error { font-size: var(--fs-sm); color: #e05a5a; }
.support-page__success { font-size: var(--fs-sm); color: #4caf50; }
@media (max-width: 768px) { .support-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); } }
</style>
