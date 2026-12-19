import { createWebHistory } from 'vue-router'
import { createApp } from './app'
import { defaultLocale, localeOf, localePattern } from './i18n'
import { syncHead } from './seo'

// The 404 fallback is prerendered in English only. For an unknown URL under another language
// (/fr/nope), the HTML doesn't match what the app renders, so render afresh instead of hydrating.
const urlLocale =
  new RegExp(`^/(${localePattern})(/|$)`).exec(location.pathname)?.[1] ?? defaultLocale
const prerendered = document.documentElement.lang === urlLocale

const { app, router } = createApp(createWebHistory(import.meta.env.BASE_URL), prerendered)

// Keep <html lang> and the head tags (title, description, canonical, hreflang, social cards,
// structured data) in step with the page after every in-app navigation.
router.afterEach((to, _from, failure) => {
  if (failure) return
  document.documentElement.lang = localeOf(to)
  syncHead(to)
})

router.isReady().then(() => app.mount('#app'))
