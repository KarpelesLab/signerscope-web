import { createWebHistory } from 'vue-router'
import { createApp } from './app'
import { defaultLocale, localeOf, localePattern, messagesFor, pageMeta } from './i18n'

// The 404 fallback is prerendered in English only. For an unknown URL under another language
// (/fr/nope), the HTML doesn't match what the app renders, so render afresh instead of hydrating.
const urlLocale =
  new RegExp(`^/(${localePattern})(/|$)`).exec(location.pathname)?.[1] ?? defaultLocale
const prerendered = document.documentElement.lang === urlLocale

const { app, router } = createApp(createWebHistory(import.meta.env.BASE_URL), prerendered)

router.afterEach((to) => {
  const locale = localeOf(to)
  const { title, description } = pageMeta(messagesFor(locale), to.name)
  document.documentElement.lang = locale
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
})

router.isReady().then(() => app.mount('#app'))
