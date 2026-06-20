import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'
import PreviewView from '../views/PreviewView.vue'
import CustomizeView from '../views/CustomizeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: LandingView,
    },
    {
      path: '/preview/:id',
      name: 'preview',
      component: PreviewView,
    },
    {
      path: '/customize/:id',
      name: 'customize',
      component: CustomizeView,
    },
  ],
})

export default router
