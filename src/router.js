import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: '文章' } },
    { path: '/posts/:slug', name: 'post', component: () => import('./views/PostView.vue') },
    { path: '/about', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: '关于' } },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFound.vue'), meta: { title: '找不到页面' } },
  ],
  scrollBehavior(to, from, saved) {
    return saved || { top: 0 }
  },
})
