<template>
  <section class="login-form">
    <h1 class="login-form__title text-h2">{{ isLogin ? 'Вход' : 'Регистрация' }}</h1>

    <form class="login-form__form" novalidate @submit.prevent="submit">
      <AppInput
        v-if="!isLogin"
        v-model="form.name"
        label="Имя"
        placeholder="Ваше имя"
        autocomplete="name"
        :error="errors.name"
      />
      <AppInput
        v-model="form.email"
        label="Email"
        type="email"
        placeholder="email@example.com"
        autocomplete="email"
        :error="errors.email"
      />
      <AppInput
        v-model="form.password"
        label="Пароль"
        type="password"
        :placeholder="isLogin ? 'Введите пароль' : 'Минимум 6 символов'"
        autocomplete="current-password"
        :error="errors.password"
      />

      <p v-if="serverError" class="login-form__server-error" role="alert">{{ serverError }}</p>

      <AppButton type="submit" variant="primary" :loading="loading" class="login-form__submit">
        {{ isLogin ? 'Войти' : 'Создать аккаунт' }}
      </AppButton>
    </form>

    <p class="login-form__switch">
      {{ isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
      <router-link :to="isLogin ? '/register' : '/login'" class="login-form__switch-link">
        {{ isLogin ? 'Зарегистрироваться' : 'Войти' }}
      </router-link>
    </p>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppInput from '@/components/atoms/AppInput.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({
  mode: { type: String, default: 'login' }, // 'login' | 'register'
})

const isLogin = computed(() => props.mode === 'login')
const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const form = reactive({ name: '', email: '', password: '' })
const errors = reactive({ name: null, email: null, password: null })
const serverError = ref(null)
const loading = ref(false)

function validate() {
  errors.name = (!isLogin.value && form.name.length < 2) ? 'Минимум 2 символа' : null
  errors.email = !form.email.includes('@') ? 'Некорректный email' : null
  errors.password = form.password.length < 6 ? 'Минимум 6 символов' : null
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  if (!validate()) return
  loading.value = true
  serverError.value = null
  try {
    if (isLogin.value) {
      await auth.login({ email: form.email, password: form.password })
    } else {
      await auth.register({ name: form.name, email: form.email, password: form.password })
    }
    router.push(route.query.redirect || '/')
  } catch (e) {
    serverError.value = e?.response?.data?.message || 'Произошла ошибка'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-form {
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: var(--sp-10) var(--sp-8);
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
  width: 100%;
  max-width: 27.5rem;
}

.login-form__title { color: var(--color-text-primary); text-align: center; }

.login-form__form {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
}

.login-form__server-error {
  font-size: var(--fs-sm);
  color: #e05a5a;
  text-align: center;
}

.login-form__submit { width: 100%; margin-top: var(--sp-2); }

.login-form__switch {
  text-align: center;
  font-size: var(--fs-sm);
  color: var(--color-text-secondary);
}
.login-form__switch-link {
  color: var(--color-accent);
  margin-left: 0.25rem;
  transition: opacity var(--transition);
}
.login-form__switch-link:hover { opacity: 0.8; }
</style>
