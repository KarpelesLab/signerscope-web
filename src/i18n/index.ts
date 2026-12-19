import { computed, shallowReactive } from 'vue'
import { useRoute, type RouteLocationNormalizedLoaded } from 'vue-router'
import en from './en'

export type Messages = typeof en

// English lives at the root; every other language under /<code>/.
export const defaultLocale = 'en'
export const locales = [
  { code: 'en', label: 'English', og: 'en_US' },
  { code: 'fr', label: 'Français', og: 'fr_FR' },
  { code: 'ja', label: '日本語', og: 'ja_JP' },
] as const

export type Locale = (typeof locales)[number]['code']

// Route pattern for the optional language prefix.
export const localePattern = locales
  .map((l) => l.code)
  .filter((c) => c !== defaultLocale)
  .join('|')

const loaders: Record<Exclude<Locale, 'en'>, () => Promise<{ default: Messages }>> = {
  fr: () => import('./fr'),
  ja: () => import('./ja'),
}

// English ships with the app; other catalogs load on demand (see the router guard).
const catalogs = shallowReactive<Partial<Record<Locale, Messages>>>({ en })

export async function loadLocale(locale: Locale) {
  if (locale !== 'en' && !catalogs[locale]) catalogs[locale] = (await loaders[locale]()).default
}

export function messagesFor(locale: Locale): Messages {
  return catalogs[locale] ?? en
}

export function localeOf(route: Pick<RouteLocationNormalizedLoaded, 'params'>): Locale {
  const p = route.params.locale
  return locales.some((l) => l.code === p) ? (p as Locale) : defaultLocale
}

// '/support#makers' -> '/fr/support#makers'; the home page is '/fr/'.
export function localePath(locale: Locale, path: string) {
  return locale === defaultLocale ? path : `/${locale}${path}`
}

// The path of a route without its language prefix, e.g. '/fr/support' -> '/support'.
export function barePath(route: Pick<RouteLocationNormalizedLoaded, 'params' | 'path'>) {
  const locale = localeOf(route)
  if (locale === defaultLocale) return route.path
  return route.path.slice(locale.length + 1) || '/'
}

export function pageMeta(m: Messages, routeName: unknown) {
  const pages = m.meta.pages as Record<string, { title: string; description: string }>
  const page = pages[String(routeName)]
  const home = m.meta.pages.home
  if (!page || page === home) return { title: home.title, description: home.description }
  return { title: `${page.title} · SignerScope`, description: page.description || home.description }
}

export function useI18n() {
  const route = useRoute()
  const locale = computed(() => localeOf(route))
  const t = computed(() => messagesFor(locale.value))
  const lp = (path: string) => localePath(locale.value, path)
  return { locale, t, lp }
}
