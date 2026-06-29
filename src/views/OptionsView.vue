<template>
  <div class="opts-page">
    <AppHeader />
    <main class="opts-page__main">
      <div class="opts-page__container">
        <AppBreadcrumbs :items="breadcrumbs" />
        <h1 class="opts-page__title">Настройки профиля</h1>

        <div class="opts-page__layout">
          <!-- ── Avatar card ── -->
          <div class="opts-card opts-card--avatar">
            <h2 class="opts-card__heading">Фото профиля</h2>
            <div class="opts-card__avatar-wrap">
              <img
                v-if="avatarPreview || user?.avatarUrl"
                :src="avatarPreview || user?.avatarUrl"
                alt="Аватар"
                class="opts-card__avatar-img"
              />
              <span v-else class="opts-card__avatar-letter">
                {{ (user?.name || '?')[0].toUpperCase() }}
              </span>
            </div>
            <label class="opts-card__upload-btn">
              <input type="file" accept="image/jpeg,image/png" class="sr-only" @change="onAvatarChange" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Заменить фото
            </label>
            <p class="opts-card__hint">JPG или PNG, до 5 МБ</p>
          </div>

          <!-- ── Right column ── -->
          <div class="opts-page__right">

            <!-- Account card -->
            <div class="opts-card">
              <h2 class="opts-card__heading">Учетная запись</h2>
              <div class="opts-card__fields">
                <AppInput
                  v-model="form.name"
                  label="Имя"
                  placeholder="Ваше имя"
                  class="opts-field--name"
                />
                <AppInput
                  v-model="form.email"
                  label="Почта"
                  type="email"
                  placeholder="email@example.com"
                  :error="errors.email"
                />
                <AppInput
                  label="Пароль"
                  type="password"
                  value="••••••••"
                  disabled
                  class="opts-field--pwd-display"
                />
              </div>
            </div>

            <!-- Change password card -->
            <div class="opts-card">
              <h2 class="opts-card__heading">Смена пароля</h2>
              <div class="opts-card__fields">
                <AppInput
                  v-model="form.oldPassword"
                  label="Старый пароль"
                  type="password"
                  placeholder="••••••••"
                />
                <AppInput
                  v-model="form.newPassword"
                  label="Новый пароль"
                  type="password"
                  placeholder="••••••••"
                  :error="errors.newPassword"
                />
              </div>
            </div>

            <!-- Action bar -->
            <div class="opts-page__actions">
              <span v-if="isDirty" class="opts-page__unsaved">Несохранённые изменения</span>
              <div class="opts-page__action-btns">
                <AppButton variant="secondary" tag="router-link" :to="`/users/${user?.id}`">
                  Отмена
                </AppButton>
                <AppButton :loading="saving" :disabled="!isDirty" @click="save">
                  Сохранить
                </AppButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { usersApi } from '@/api/users'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppBreadcrumbs from '@/components/atoms/AppBreadcrumbs.vue'
import AppInput from '@/components/atoms/AppInput.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const auth = useAuthStore()
const { user } = storeToRefs(auth)

const breadcrumbs = computed(() => [
  { label: 'Главная', to: '/' },
  { label: 'Личный кабинет', to: `/users/${user.value?.id}` },
  { label: 'Настройки профиля' },
])

const form = reactive({ name: '', email: '', oldPassword: '', newPassword: '' })
const errors = reactive({ email: null, newPassword: null })
const saving = ref(false)
const avatarPreview = ref(null)
const avatarFile = ref(null)

const initial = ref({ name: '', email: '' })

const isDirty = computed(() =>
  form.name !== initial.value.name ||
  form.email !== initial.value.email ||
  !!form.oldPassword ||
  !!form.newPassword ||
  !!avatarFile.value
)

onMounted(() => {
  form.name  = user.value?.name  || ''
  form.email = user.value?.email || ''
  initial.value = { name: form.name, email: form.email }
})

function onAvatarChange(e) {
  const file = e.target.files[0]
  if (!file) return
  avatarFile.value = file
  avatarPreview.value = URL.createObjectURL(file)
}

async function save() {
  if (!isDirty.value) return
  errors.email       = !form.email.includes('@') ? 'Некорректный email' : null
  errors.newPassword = form.newPassword && form.newPassword.length < 6 ? 'Минимум 6 символов' : null
  if (Object.values(errors).some(Boolean)) return
  saving.value = true
  try {
    await usersApi.update(user.value.id, { name: form.name, email: form.email })
    if (avatarFile.value) await usersApi.updateAvatar(user.value.id, avatarFile.value)
    if (form.oldPassword && form.newPassword)
      await usersApi.changePassword(user.value.id, { oldPassword: form.oldPassword, newPassword: form.newPassword })
    await auth.fetchMe()
    form.oldPassword = ''
    form.newPassword = ''
    avatarFile.value = null
    initial.value = { name: form.name, email: form.email }
  } catch (e) {
    errors.email = e?.response?.data?.message || 'Ошибка сохранения'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

/* ── Page shell ── */
.opts-page { display: flex; flex-direction: column; min-height: 100dvh; }
.opts-page__main { flex: 1; }

.opts-page__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--sp-6) var(--page-padding-x) var(--sp-16);
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
}

.opts-page__title {
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 4vw, 2rem);
  color: var(--color-text-primary);
}

/* ── Layout ── */
.opts-page__layout {
  display: grid;
  grid-template-columns: 20rem 1fr;
  gap: var(--sp-6);
  align-items: flex-start;
}

.opts-page__right {
  display: flex;
  flex-direction: column;
  gap: var(--sp-5);
}

/* ── Cards ── */
.opts-card {
  background: var(--color-surface-glass);
  border-radius: var(--radius-lg);
  padding: 2rem 2rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
}

.opts-card__heading {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
}

/* ── Avatar card ── */
.opts-card--avatar { align-items: center; text-align: center; }

.opts-card__avatar-wrap {
  width: 8rem;
  height: 8rem;
  border-radius: 50%;
  overflow: hidden;
  background: rgba(244, 236, 220, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.opts-card__avatar-img { width: 100%; height: 100%; object-fit: cover; }
.opts-card__avatar-letter { font-size: 2.5rem; font-weight: var(--fw-semibold); color: var(--color-text-primary); }

.opts-card__upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  height: 3.25rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-glass-10);
  border: 1px solid rgba(244, 236, 220, 0.12);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  cursor: pointer;
  justify-content: center;
  transition: background var(--transition);
}
.opts-card__upload-btn:hover { background: rgba(244, 236, 220, 0.14); }

.opts-card__hint {
  font-size: var(--fs-xs);
  color: var(--color-text-disabled);
}

/* ── Fields grid ── */
.opts-card__fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-5);
}

/* Name only on mobile */
.opts-field--name { display: none; }

/* ── Action bar ── */
.opts-page__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--sp-4);
  padding-top: var(--sp-2);
}

.opts-page__unsaved {
  font-size: var(--fs-sm);
  color: var(--color-text-disabled);
  margin-right: auto;
}

.opts-page__action-btns {
  display: flex;
  gap: var(--sp-3);
}

/* ── Responsive ── */
@media (max-width: 1024px) {
  .opts-page__layout { grid-template-columns: 1fr; }
  .opts-card--avatar { max-width: 100%; }
}

@media (max-width: 768px) {
  .opts-page__container { padding: var(--sp-5) var(--page-padding-x-sm) var(--sp-12); }

  /* Fields: single column on mobile */
  .opts-card__fields { grid-template-columns: 1fr; }

  /* Show Name, hide password display on mobile */
  .opts-field--name { display: flex; }
  .opts-field--pwd-display { display: none; }

  /* Actions on mobile */
  .opts-page__actions { flex-wrap: wrap; }
  .opts-page__unsaved { width: 100%; text-align: center; margin-right: 0; }
  .opts-page__action-btns { width: 100%; }
  .opts-page__action-btns :deep(.app-btn) { flex: 1; }
}
</style>
