<template>
  <section class="comments" aria-label="Комментарии">
    <h2 class="comments__title text-h2">Комментарии</h2>

    <form v-if="isAuthenticated" class="comments__form" @submit.prevent="submit">
      <AppInput
        v-model="text"
        placeholder="Напишите комментарий..."
        :error="error"
      />
      <AppButton type="submit" variant="primary" :loading="submitting">
        Отправить
      </AppButton>
    </form>
    <p v-else class="comments__auth-hint">
      <router-link to="/login">Войдите</router-link>, чтобы оставить комментарий
    </p>

    <ul v-if="comments.length" class="comments__list">
      <li
        v-for="comment in comments"
        :key="comment.id"
        class="comments__item"
      >
        <div class="comments__avatar-wrap" aria-hidden="true">
          <img
            v-if="comment.user.avatarUrl"
            :src="comment.user.avatarUrl"
            :alt="comment.user.name || ''"
            class="comments__avatar"
          />
          <span v-else class="comments__avatar-placeholder">
            {{ (comment.user.name || '?')[0].toUpperCase() }}
          </span>
        </div>
        <div class="comments__body">
          <div class="comments__meta">
            <span class="comments__author">{{ comment.user.name }}</span>
            <time class="comments__date" :datetime="comment.createdAt">
              {{ formatDate(comment.createdAt) }}
            </time>
          </div>
          <p class="comments__text">{{ comment.text }}</p>
          <button
            v-if="user?.id === comment.user.id"
            type="button"
            class="comments__delete"
            @click="$emit('delete', comment.id)"
          >
            Удалить
          </button>
        </div>
      </li>
    </ul>

    <div v-if="hasMore" class="comments__more">
      <AppButton variant="secondary" @click="$emit('load-more')">
        Показать ещё
      </AppButton>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import AppInput from '@/components/atoms/AppInput.vue'
import AppButton from '@/components/atoms/AppButton.vue'

const props = defineProps({
  comments:   { type: Array, default: () => [] },
  hasMore:    { type: Boolean, default: false },
  submitting: { type: Boolean, default: false },
})
const emit = defineEmits(['submit', 'delete', 'load-more'])

const { isAuthenticated, user } = storeToRefs(useAuthStore())
const text = ref('')
const error = ref(null)

function submit() {
  if (!text.value.trim()) { error.value = 'Введите текст'; return }
  error.value = null
  emit('submit', text.value.trim())
  text.value = ''
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}
</script>

<style scoped>
.comments { display: flex; flex-direction: column; gap: var(--sp-8); }
.comments__title { color: var(--color-text-primary); }

.comments__form {
  display: flex;
  gap: var(--sp-3);
  align-items: flex-start;
}
.comments__form > :first-child { flex: 1; }

.comments__auth-hint {
  font-size: var(--fs-sm);
  color: var(--color-text-secondary);
}
.comments__auth-hint a { color: var(--color-accent); }

.comments__list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
}

.comments__item {
  display: flex;
  gap: var(--sp-4);
  align-items: flex-start;
}

.comments__avatar-wrap { flex-shrink: 0; }
.comments__avatar,
.comments__avatar-placeholder {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.comments__avatar { object-fit: cover; }
.comments__avatar-placeholder {
  background: var(--color-surface-glass-10);
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
}

.comments__body { display: flex; flex-direction: column; gap: var(--sp-2); flex: 1; }

.comments__meta { display: flex; align-items: center; gap: var(--sp-3); }
.comments__author { font-weight: var(--fw-medium); font-size: var(--fs-base); color: var(--color-text-primary); }
.comments__date { font-size: var(--fs-sm); color: var(--color-text-disabled); }

.comments__text { font-size: var(--fs-base); color: var(--color-text-secondary); line-height: var(--lh-loose); }

.comments__delete {
  font-size: var(--fs-sm);
  color: var(--color-text-disabled);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  align-self: flex-start;
  transition: color var(--transition);
}
.comments__delete:hover { color: #e05a5a; }

.comments__more { display: flex; justify-content: center; }
</style>
