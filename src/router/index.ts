import { createRouter, type RouterHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import SupportPage from '@/pages/SupportPage.vue'
import SponsorIntroPage from '@/pages/SponsorIntroPage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import { loadLocale, localeOf, localePattern } from '@/i18n'

declare module 'vue-router' {
  interface RouteMeta {
    noindex?: boolean
  }
}

// Every page exists at /<path> (English) and /<locale>/<path>. Titles and descriptions
// live in the language catalogs (src/i18n), keyed by route name.
export const routes: RouteRecordRaw[] = [
  {
    path: `/:locale(${localePattern})?`,
    children: [
      { path: '', name: 'home', component: HomePage },
      { path: 'support', name: 'support', component: SupportPage },
      { path: 'about', name: 'about', component: AboutPage },
      {
        // Private page shared directly with prospective sponsors: not linked, not indexed.
        path: 'sponsor-intro',
        name: 'sponsor-intro',
        component: SponsorIntroPage,
        meta: { noindex: true },
      },
      {
        path: ':pathMatch(.*)*',
        name: 'not-found',
        component: NotFoundPage,
        meta: { noindex: true },
      },
    ],
  },
]

export function makeRouter(history: RouterHistory) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, _from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 72 }
      return { top: 0 }
    },
  })
  // Fetch the page's language before it renders.
  router.beforeEach(async (to) => {
    await loadLocale(localeOf(to))
  })
  return router
}
