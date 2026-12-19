// Build-time prerender: renders each route of the client build to static HTML, once per
// language, so crawlers and link previews get the full content and head tags without
// running JavaScript.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')
const siteUrl = 'https://signerscope.com'

// Indexable pages go in the sitemap.
const pages = [
  { path: '/', sitemap: true },
  { path: '/support', sitemap: true },
  { path: '/about', sitemap: true },
  { path: '/sponsor-intro', sitemap: false },
]

const { render, locales, defaultLocale, localePath } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
)
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')

// Preload the latin subsets of the two variable fonts used above the fold.
const assets = readdirSync(resolve(dist, 'assets'))
const preloads = assets
  .filter((f) => /^(instrument-sans|jetbrains-mono)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

// GitHub Pages serves support.html at /support (no trailing-slash redirect), and
// fr/index.html at /fr/.
const fileFor = (url) => (url.endsWith('/') ? `${url}index.html` : `${url}.html`).slice(1)

async function prerender(url, file) {
  const { html, head, lang } = await render(url)
  const out = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', [head, preloads].filter(Boolean).join('\n    '))
    .replace('<!--app-html-->', html)
  mkdirSync(dirname(resolve(dist, file)), { recursive: true })
  writeFileSync(resolve(dist, file), out)
  console.log(`prerendered ${url} -> dist/${file}`)
}

for (const page of pages) {
  for (const { code } of locales) {
    const url = localePath(code, page.path)
    await prerender(url, fileFor(url))
  }
}
// GitHub Pages' fallback for unknown paths, in any language: the browser re-renders it in
// the language of the URL.
await prerender('/404', '404.html')

const lastmod = new Date().toISOString().slice(0, 10)
const entries = pages
  .filter((p) => p.sitemap)
  .flatMap((p) =>
    locales.map(({ code }) =>
      [
        '  <url>',
        `    <loc>${siteUrl}${localePath(code, p.path)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        ...locales.map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${siteUrl}${localePath(l.code, p.path)}" />`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${localePath(defaultLocale, p.path)}" />`,
        '  </url>',
      ].join('\n'),
    ),
  )
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)
console.log('wrote dist/sitemap.xml')

rmSync(ssrDir, { recursive: true, force: true })
