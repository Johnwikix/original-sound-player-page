import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import SincerusPage from '@/views/SincerusPage.vue'
import LightRhymesPage from '@/views/LightRhymesPage.vue'
import UserGuidePage from '@/views/UserGuidePage.vue'
import FaqPage from '@/views/FaqPage.vue'

const LegalPage = () => import('@/views/LegalPage.vue')
const DisclaimerPage = () => import('@/views/DisclaimerPage.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/sincerus',
      name: 'sincerus',
      component: SincerusPage,
    },
    {
      path: '/lightrhymes',
      name: 'lightrhymes',
      component: LightRhymesPage,
    },
    {
      path: '/guide/:product(sincerus|lightrhymes)',
      name: 'guide',
      component: UserGuidePage,
    },
    {
      path: '/faq/:product(sincerus|lightrhymes)',
      name: 'faq',
      component: FaqPage,
    },
    {
      path: '/terms',
      name: 'terms',
      component: LegalPage,
      props: { documentId: 'terms' },
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: LegalPage,
      props: { documentId: 'privacy' },
    },
    {
      path: '/disclaimer',
      name: 'disclaimer',
      component: DisclaimerPage,
    },
    // 旧地址保持可用：站内改版前的书签与外部链接会落到这里。
    { path: '/guide', redirect: '/guide/sincerus' },
    { path: '/faq', redirect: '/faq/sincerus' },
    { path: '/visualization', redirect: '/lightrhymes' },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
