import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  { path: '/',            name: 'home',     component: () => import('@/views/MainView.vue') },
  { path: '/films',       name: 'films',    component: () => import('@/views/ListingView.vue'), props: { type: 'film' } },
  { path: '/serials',     name: 'serials',  component: () => import('@/views/ListingView.vue'), props: { type: 'serial' } },
  { path: '/cartoons',    name: 'cartoons', component: () => import('@/views/ListingView.vue'), props: { type: 'cartoon' } },
  { path: '/films/:id',        name: 'film',          component: () => import('@/views/FilmView.vue'),   props: true },
  { path: '/films/:id/watch',  name: 'film-player',   component: () => import('@/views/PlayerView.vue'), props: true },
  { path: '/serials/:id',      name: 'serial',        component: () => import('@/views/FilmView.vue'),   props: (r) => ({ id: r.params.id, type: 'serial' }) },
  { path: '/serials/:id/watch',name: 'serial-player', component: () => import('@/views/PlayerView.vue'), props: (r) => ({ id: r.params.id, type: 'serial' }) },
  { path: '/search',      name: 'search',   component: () => import('@/views/SearchView.vue') },
  { path: '/persons/:id', name: 'person',   component: () => import('@/views/PersonaView.vue'), props: true },
  { path: '/login',       name: 'login',    component: () => import('@/views/LoginView.vue'), meta: { guest: true } },
  { path: '/register',    name: 'register', component: () => import('@/views/RegisterView.vue'), meta: { guest: true } },
  { path: '/users/:id',   name: 'user',     component: () => import('@/views/UserView.vue'), props: true },
  { path: '/favorites',   name: 'favorites',component: () => import('@/views/UserView.vue'), meta: { auth: true } },
  { path: '/settings',    name: 'settings', component: () => import('@/views/OptionsView.vue'), meta: { auth: true } },
  { path: '/about',       name: 'about',    component: () => import('@/views/AboutView.vue') },
  { path: '/support',     name: 'support',  component: () => import('@/views/SupportView.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.auth && !auth.isAuthenticated) return { name: 'login', query: { redirect: to.fullPath } }
  if (to.meta.guest && auth.isAuthenticated) return { name: 'home' }
})

export default router
