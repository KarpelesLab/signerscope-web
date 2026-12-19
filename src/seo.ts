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
import { explainer, site, sponsors } from './site'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function jsonLd(locale: Locale, m: Messages) {
  const home = site.url + localePath(locale, '/')
  const org = {
    '@type': 'Organization',
    '@id': `${site.url}/#org`,
    name: site.company.name,
    url: `${site.url}/about`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.company.city,
      addressCountry: site.company.country,
    },
    founder: { '@type': 'Person', name: site.founder.name, sameAs: [site.founder.x] },
    sponsor: sponsors.map((s) => ({ '@type': 'Organization', name: s.name, url: s.url })),
  }
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        url: home,
        name: site.name,
        description: m.meta.pages.home.description,
        publisher: { '@id': `${site.url}/#org` },
        inLanguage: locale,
      },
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
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

// Head tags for one route, injected into the static HTML at build time.
export function headTags(route: RouteLocationNormalizedLoaded) {
  const locale = localeOf(route)
  const m = messagesFor(locale)
  const { title, description } = pageMeta(m, route.name)
  const bare = barePath(route)
  const urlFor = (l: Locale) => site.url + localePath(l, bare)
  const url = urlFor(locale)
  const image = site.url + site.ogImage
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
  ]
  if (route.meta.noindex) {
    // Kept out of search, but private links still get a preview card when shared.
    tags.push('<meta name="robots" content="noindex" />')
    if (route.name === 'not-found') return tags.join('\n    ')
  } else {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      ...locales.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${urlFor(l.code)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${urlFor(defaultLocale)}" />`,
      '<meta name="robots" content="index, follow, max-image-preview:large" />',
    )
  }
  tags.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:secure_url" content="${image}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(site.name + ': ' + m.meta.tagline)}" />`,
    ...locales.map(
      (l) =>
        `<meta property="og:locale${l.code === locale ? '' : ':alternate'}" content="${l.og}" />`,
    ),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  )
  if (route.name === 'home') tags.push(jsonLd(locale, m))
  return tags.join('\n    ')
}
