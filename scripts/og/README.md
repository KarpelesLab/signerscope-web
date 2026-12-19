# Social preview images

`build.mjs` draws the 1200x630 Open Graph card for each language and writes it to `public/`:

| Language | File               |
| -------- | ------------------ |
| en       | `public/og.png`    |
| fr       | `public/og.fr.png` |
| ja       | `public/og.ja.png` |

```sh
npm ci                                  # fonts come from node_modules/@fontsource-variable
node scripts/og/build.mjs               # fr and ja
node scripts/og/build.mjs en fr ja      # all three; en overwrites public/og.png
node scripts/og/build.mjs --out /tmp/og en   # render elsewhere, to compare before replacing
node scripts/og/build.mjs --html ja > /tmp/ja.html   # just the page, to open in a browser
```

It needs Node 24 or later (the catalogs in `src/i18n/*.ts` are imported directly), a Chrome or
Chromium binary (`CHROME=/path/to/chrome` if it is not on `PATH`) and, optionally, `optipng`
to shrink the result. No npm dependency is involved.

## What comes from where

- Headline: `home.hero.title` from the language's catalog. The line breaks are listed in
  `layout` in `build.mjs`, and the script stops if they no longer add up to the catalog string.
- Pitch under the headline: written in `layout`, since no catalog entry is that short. It
  condenses `meta.pages.home.description` and keeps that entry's wording.
- Chart: the same synthetic traces as `src/components/SweepChart.vue` (same generator, same
  seeds), without axes.
- Colours: the dark theme in `src/assets/main.css`. Logo mark: `src/components/BrandMark.vue`.

## Fonts

Latin text is set in Instrument Sans and JetBrains Mono, as on the site. Japanese uses the
first installed face of: Noto Sans CJK JP, Noto Sans JP, Hiragino Sans, M+ 1p, IPAPGothic. The
committed `og.ja.png` was rendered with M+ 1p. The page is marked `lang="ja"`, so a pan-CJK
font picks Japanese glyph shapes; check `fc-list :lang=ja` if the result looks off.

## Adding a language

Add an entry to `layout` and `type` in `build.mjs`, run the script, look at the image, and
point `og:image` for that language at the new file. After changing an image that is already
live, bump its `?v=` query string so that link previews are refetched.

`public/og.png` predates this script. The English output matches it to within a pixel of
anti-aliasing, so it was left as it is.
