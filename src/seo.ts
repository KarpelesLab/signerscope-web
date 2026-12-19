import type { RouteLocationNormalizedLoaded } from 'vue-router'
import {
  barePath,
  defaultLocale,
  localeOf,
  localePath,
  locales,
  messagesFor,
  pageMeta,
  type Locale,
  type Messages,
} from './i18n'
import { explainer, ogImagePath, site, sponsors } from './site'

// One element of <head>. The same list feeds the build-time prerender (renderHead) and the
// browser after each in-app navigation (syncHead), so the two cannot drift apart.
export interface HeadTag {
  tag: 'title' | 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  text?: string
}

// Marks the tags this module owns, so the browser can find the prerendered ones.
const MANAGED = 'data-head'

const meta = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { name, content } })
const og = (property: string, content: string): HeadTag => ({
  tag: 'meta',
  attrs: { property, content },
})
const link = (rel: string, href: string, hreflang?: string): HeadTag => ({
  tag: 'link',
  attrs: hreflang ? { rel, hreflang, href } : { rel, href },
})

const orgId = `${site.url}/#org`
const founderId = `${site.url}/#founder`

function orgNode(founder: object) {
  return {
    '@type': 'Organization',
    '@id': orgId,
    name: site.company.name,
    url: `${site.url}/about`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.company.city,
      addressCountry: site.company.country,
    },
    founder,
    sponsor: sponsors.map((s) => ({ '@type': 'Organization', name: s.name, url: s.url })),
  }
}

function websiteNode(locale: Locale, m: Messages) {
  const home = site.url + localePath(locale, '/')
  return {
    '@type': 'WebSite',
    '@id': `${home}#website`,
    url: home,
    name: site.name,
    description: m.meta.pages.home.description,
    publisher: { '@id': orgId },
    inLanguage: locale,
  }
}

const founderInline = { '@type': 'Person', name: site.founder.name, sameAs: [site.founder.x] }

function homeGraph(locale: Locale, m: Messages) {
  return [
    orgNode(founderInline),
    websiteNode(locale, m),
    ...explainer.videos.map((v) => ({
      '@type': 'VideoObject',
      name: v.title,
      description: m.meta.videoDescription,
      inLanguage: v.lang,
      thumbnailUrl: site.url + v.poster,
      contentUrl: site.url + v.src,
      uploadDate: explainer.uploadDate,
      duration: v.duration,
      creator: { '@type': 'Organization', name: explainer.credit, url: 'https://www.tibane.net/' },
    })),
  ]
}

// Inner pages: the page itself, its breadcrumb trail, and the site and organization it
// belongs to. Only facts from src/site.ts and the language catalogs.
function pageGraph(page: 'support' | 'about', locale: Locale, m: Messages) {
  const home = site.url + localePath(locale, '/')
  const url = site.url + localePath(locale, `/${page}`)
  const { title, description } = m.meta.pages[page]
  const about = page === 'about'
  const webPage = {
    '@type': about ? 'AboutPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { '@id': `${home}#website` },
    ...(about ? { about: { '@id': orgId }, mainEntity: { '@id': orgId } } : {}),
    breadcrumb: { '@id': `${url}#breadcrumb` },
  }
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: home },
      { '@type': 'ListItem', position: 2, name: title, item: url },
    ],
  }
  if (!about) return [webPage, breadcrumb, websiteNode(locale, m), orgNode(founderInline)]
  // The About page is about the organization and the person behind it: the founder gets a
  // node of their own.
  const founder = { ...founderInline, '@id': founderId, worksFor: { '@id': orgId } }
  return [webPage, breadcrumb, websiteNode(locale, m), orgNode({ '@id': founderId }), founder]
}

function jsonLd(graph: object[]): HeadTag {
  const data = { '@context': 'https://schema.org', '@graph': graph }
  return {
    tag: 'script',
    attrs: { type: 'application/ld+json' },
    // Escaped so the JSON can never close its own <script> element.
    text: JSON.stringify(data).replace(/</g, '\\u003c'),
  }
}

// Head tags for one route, in document order.
export function headModel(route: RouteLocationNormalizedLoaded): HeadTag[] {
  const locale = localeOf(route)
  const m = messagesFor(locale)
  const { title, description } = pageMeta(m, route.name)
  const bare = barePath(route)
  const urlFor = (l: Locale) => site.url + localePath(l, bare)
  const url = urlFor(locale)
  const image = site.url + ogImagePath(locale)
  const tags: HeadTag[] = [
    { tag: 'title', attrs: {}, text: title },
    meta('description', description),
  ]
  if (route.meta.noindex) {
    // Kept out of search, but private links still get a preview card when shared.
    tags.push(meta('robots', 'noindex'))
    if (route.name === 'not-found') return tags
  } else {
    tags.push(
      link('canonical', url),
      ...locales.map((l) => link('alternate', urlFor(l.code), l.code)),
      link('alternate', urlFor(defaultLocale), 'x-default'),
      meta('robots', 'index, follow, max-image-preview:large'),
    )
  }
  tags.push(
    og('og:type', 'website'),
    og('og:site_name', site.name),
    og('og:title', title),
    og('og:description', description),
    og('og:url', url),
    og('og:image', image),
    og('og:image:secure_url', image),
    og('og:image:type', 'image/png'),
    og('og:image:width', '1200'),
    og('og:image:height', '630'),
    og('og:image:alt', `${site.name}: ${m.meta.tagline}`),
    ...locales.map((l) => og(l.code === locale ? 'og:locale' : 'og:locale:alternate', l.og)),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', title),
    meta('twitter:description', description),
    meta('twitter:image', image),
  )
  // Structured data only on pages meant for search.
  if (!route.meta.noindex) {
    if (route.name === 'home') tags.push(jsonLd(homeGraph(locale, m)))
    else if (route.name === 'support' || route.name === 'about')
      tags.push(jsonLd(pageGraph(route.name, locale, m)))
  }
  return tags
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderTag({ tag, attrs, text }: HeadTag) {
  if (tag === 'title') return `<title>${esc(text ?? '')}</title>`
  const a = Object.entries(attrs)
    .map(([k, v]) => `${k}="${esc(v)}"`)
    .join(' ')
  if (tag === 'script') return `<script ${a} ${MANAGED}>${text ?? ''}</script>`
  return `<${tag} ${a} ${MANAGED} />`
}

// The head of one route as HTML, injected into the static page at build time.
export function headTags(route: RouteLocationNormalizedLoaded) {
  return headModel(route).map(renderTag).join('\n    ')
}

function matches(el: Element, { tag, attrs, text }: HeadTag) {
  return (
    el.localName === tag &&
    el.attributes.length === Object.keys(attrs).length + 1 &&
    Object.entries(attrs).every(([k, v]) => el.getAttribute(k) === v) &&
    (text === undefined || el.textContent === text)
  )
}

// Browser only: bring <head> in line with the route after an in-app navigation. Adopts the
// prerendered tags when they are already right, otherwise replaces the whole managed set, so
// nothing is duplicated and tags that no longer apply (canonical on a noindex page, another
// page's structured data) are dropped.
export function syncHead(route: RouteLocationNormalizedLoaded) {
  const model = headModel(route)
  const title = model.find((t) => t.tag === 'title')?.text ?? ''
  if (document.title !== title) document.title = title
  const wanted = model.filter((t) => t.tag !== 'title')
  const current = [...document.head.querySelectorAll(`[${MANAGED}]`)]
  if (current.length === wanted.length && current.every((el, i) => matches(el, wanted[i]!))) return
  for (const el of current) el.remove()
  const fresh = wanted.map(({ tag, attrs, text }) => {
    const el = document.createElement(tag)
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    el.setAttribute(MANAGED, '')
    if (text !== undefined) el.textContent = text
    return el
  })
  const anchor = document.head.querySelector('title')
  if (anchor) anchor.after(...fresh)
  else document.head.prepend(...fresh)
}
