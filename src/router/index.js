import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/home.vue'
import Bible from '@/views/bible.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/bible',
      name: 'bible',
      component: Bible,
    },
  ],
})

export default router
