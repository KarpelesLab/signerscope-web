#!/usr/bin/env node
// Social preview images (Open Graph, 1200x630), one per language:
//   public/og.png (en), public/og.fr.png, public/og.ja.png
//
// Usage (after `npm ci`, which provides the fonts; needs Node 24+ to import the .ts catalogs):
//   node scripts/og/build.mjs                 # fr and ja, written to public/
//   node scripts/og/build.mjs en fr ja        # pick languages (en overwrites public/og.png)
//   node scripts/og/build.mjs --out /tmp/x en # write somewhere else, e.g. to compare first
//   node scripts/og/build.mjs --html ja       # print the page instead of rendering it
//
// Renders an HTML page with headless Chrome (CHROME=/path/to/chrome to override), then
// shrinks the PNG with optipng when it is installed. See README.md in this directory.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')

const W = 1200
const H = 630

// Colours: the dark theme in src/assets/main.css.
const c = {
  bg: '#0c1110',
  bgSunk: '#090d0c',
  line: '#24302d',
  text: '#e6ece9',
  textDim: '#9aa8a3',
  signal: '#7ef0b4',
  alert: '#ff6b5b',
  warn: '#f2c14e',
  window: '#121e1a', // signal at 6% over bg, as the chart's search window
}

// Per language: how the headline (home.hero.title in the catalog) is split into lines, and the
// one-line pitch under it. The pitch is not a catalog entry: it condenses meta.pages.home
// .description, reusing that entry's wording in each language. Lines are explicit so that
// Japanese never breaks inside a phrase.
const layout = {
  en: {
    file: 'og.png',
    title: ['Find the antenna', 'that shouldn’t be', 'there.'],
    pitch: ['Open-hardware RF detector for spy', 'implants in hardware wallets.'],
  },
  fr: {
    file: 'og.fr.png',
    title: ['Trouvez l’antenne', 'qui ne devrait pas', 'être là.'],
    pitch: ['Détecteur RF open hardware d’implants', 'espions pour hardware wallets.'],
  },
  ja: {
    file: 'og.ja.png',
    joiner: '',
    title: ['あるはずのない', 'アンテナを', '見つけ出す。'],
    pitch: ['ハードウェアウォレットの', 'スパイインプラントを見つける', 'オープンハードウェアのRF検出器。'],
  },
}

// Latin text uses the site's fonts. Japanese falls through to an installed Japanese gothic;
// the names are tried in order, and lang="ja" keeps Chrome away from Chinese glyph variants.
const jaFonts = `'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'M+ 1p', 'IPAPGothic'`

// Per-language type tweaks (full-width glyphs set larger than Latin at the same size).
const type = {
  en: { title: 62, titleLine: 64, titleTrack: '-0.035em', pitch: 24, pitchLine: 34 },
  fr: { title: 60, titleLine: 64, titleTrack: '-0.035em', pitch: 24, pitchLine: 34 },
  ja: { title: 54, titleLine: 64, titleTrack: '0', pitch: 22, pitchLine: 34 },
}

const font = (pkg, name) =>
  pathToFileURL(join(root, 'node_modules/@fontsource-variable', pkg, 'files', name)).href

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The sweep: same synthetic traces as src/components/SweepChart.vue (same generator and seeds),
// mapped onto the card. 800 to 1600 MHz spans x 560 to 1120; 0 dB sits at y 305.
const x = (f) => 560 + (f - 800) * 0.7
const y = (db) => 305 - db * 189

function rng(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 2 ** 32 - 0.5
  }
}

function trace(seed, notch) {
  const r = rng(seed)
  const pts = []
  let drift = 0
  for (let f = 800; f <= 1600; f += 5) {
    drift = drift * 0.85 + r() * 0.05
    let v = drift + r() * 0.07
    if (notch) v -= 0.95 * Math.exp(-((f - 1171) ** 2) / (2 * 17 ** 2))
    pts.push(`${x(f).toFixed(1)},${y(v).toFixed(1)}`)
  }
  return 'M' + pts.join('L')
}

function page(locale, m) {
  const l = layout[locale]
  const t = type[locale]
  const title = m.home.hero.title
  if (l.title.join(l.joiner ?? ' ') !== title)
    throw new Error(`${locale}: headline lines no longer match home.hero.title ("${title}")`)

  const lines = (a) => a.map((s) => `<span>${esc(s)}</span>`).join('')

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${esc(m.meta.tagline)}</title>
<style>
@font-face {
  font-family: 'Instrument Sans';
  font-weight: 400 700;
  src: url('${font('instrument-sans', 'instrument-sans-latin-wght-normal.woff2')}') format('woff2');
}
@font-face {
  font-family: 'JetBrains Mono';
  font-weight: 100 800;
  src: url('${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}') format('woff2');
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body {
  position: relative;
  background-color: ${c.bg};
  background-image:
    linear-gradient(rgba(126, 240, 180, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(126, 240, 180, 0.05) 1px, transparent 1px);
  background-size: 30px 30px;
  color: ${c.text};
  font-family: 'Instrument Sans', ${locale === 'ja' ? jaFonts + ', ' : ''}sans-serif;
  font-synthesis: none;
  text-rendering: geometricPrecision;
}
.abs { position: absolute; left: 72px; white-space: nowrap; }
.abs span { display: block; }
.brand { top: 64px; height: 48px; display: flex; align-items: center; gap: 14px; }
.brand b { position: relative; left: -1px; top: -1px; font-size: 35.3px; font-weight: 700; letter-spacing: -0.03em; }
h1 {
  top: 166.5px;
  font-size: ${t.title}px;
  line-height: ${t.titleLine}px;
  font-weight: 700;
  letter-spacing: ${t.titleTrack};
}
.pitch { top: 387px; font-size: ${t.pitch}px; line-height: ${t.pitchLine}px; color: ${c.textDim}; }
.url { top: 544px; font: 500 22.6px/30px 'JetBrains Mono', monospace; color: ${c.signal}; }
svg { position: absolute; left: 0; top: 0; }
svg text { font: 500 18px 'JetBrains Mono', monospace; fill: ${c.alert}; }
</style>
</head>
<body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="${x(1000)}" y="190" width="${x(1450) - x(1000)}" height="360" fill="${c.window}"/>
  <line x1="${x(1000)}" x2="${x(1450)}" y1="390.5" y2="390.5" stroke="${c.warn}" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="${trace(7, false)}" fill="none" stroke="${c.signal}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="${trace(42, true)}" fill="none" stroke="${c.alert}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="${x(1171).toFixed(1)}" cy="${y(-0.97).toFixed(1)}" r="8" fill="${c.window}" stroke="${c.alert}" stroke-width="2.5"/>
  <text x="838" y="493.4">1171 MHz · -1.0 dB</text>
</svg>
<div class="abs brand">
  <svg style="position:static" viewBox="0 0 32 32" width="48" height="48">
    <rect x="0.33" y="0.33" width="31.34" height="31.34" rx="7" fill="${c.bgSunk}" stroke="${c.line}" stroke-width="0.67"/>
    <path d="M4 12h7c2 0 2.6 1.2 3.4 4.4.9 3.6 1.4 5.6 2.6 5.6s1.7-2 2.6-5.6C20.4 13.2 21 12 23 12h5" fill="none" stroke="${c.signal}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <b>SignerScope</b>
</div>
<h1 class="abs">${lines(l.title)}</h1>
<p class="abs pitch">${lines(l.pitch)}</p>
<p class="abs url">signerscope.com</p>
</body>
</html>
`
}

function findChrome() {
  const names = [process.env.CHROME, 'google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser']
  for (const n of names.filter(Boolean)) {
    if (n.includes('/') ? existsSync(n) : spawnSync('which', [n]).status === 0) return n
  }
  throw new Error('No Chrome found; set CHROME=/path/to/chrome')
}

const args = process.argv.slice(2)
let out = join(root, 'public')
let htmlOnly = false
const wanted = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = resolve(args[++i])
  else if (args[i] === '--html') htmlOnly = true
  else if (layout[args[i]]) wanted.push(args[i])
  else throw new Error(`Unknown argument: ${args[i]}`)
}
if (!wanted.length) wanted.push('fr', 'ja')

const tmp = mkdtempSync(join(tmpdir(), 'og-'))
try {
  mkdirSync(out, { recursive: true })
  for (const locale of wanted) {
    const m = (await import(pathToFileURL(join(root, 'src/i18n', `${locale}.ts`)).href)).default
    const html = page(locale, m)
    if (htmlOnly) {
      process.stdout.write(html)
      continue
    }
    const src = join(tmp, `${locale}.html`)
    const png = join(out, layout[locale].file)
    writeFileSync(src, html)
    // One Chrome at a time; it exits once the screenshot is written.
    const r = spawnSync(
      findChrome(),
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--disable-lcd-text',
        '--force-device-scale-factor=1',
        '--force-color-profile=srgb',
        '--font-render-hinting=none',
        '--allow-file-access-from-files',
        '--virtual-time-budget=3000',
        `--user-data-dir=${join(tmp, 'profile')}`,
        `--window-size=${W},${H}`,
        `--screenshot=${png}`,
        pathToFileURL(src).href,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'], timeout: 60000 },
    )
    if (r.status !== 0 || !existsSync(png)) throw new Error(`Chrome failed for ${locale}:\n${r.stderr}`)
    // Lossless; flattens to RGB and usually halves the file.
    spawnSync('optipng', ['-quiet', '-o5', '-strip', 'all', png])
    console.log(`${png}  ${(statSync(png).size / 1024).toFixed(0)} KB`)
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
