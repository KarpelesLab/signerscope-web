# signerscope-web

Website for [SignerScope](https://signerscope.com), an open-hardware RF detector for implanted
antennas in hardware wallets.

Vue 3 + Vite + TypeScript, deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/, copy index.html to 404.html (SPA fallback)
npm run preview    # serve dist/
```

## Layout

```
src/site.ts            links and names used across the site
src/i18n/              language catalogs (en.ts is the reference) and locale helpers
src/seo.ts             head tags and structured data per route, for the prerender and the browser
scripts/prerender.mjs  renders every page in every language to static HTML, writes the sitemap
scripts/og/            generator for the social preview images (public/og*.png)
src/pages/             routed pages (HomePage, NotFoundPage)
src/components/        header, footer, the sweep chart
src/assets/main.css    design tokens (dark/light) and global styles
public/                copied as-is: CNAME, favicon, board renders in img/
```

## Languages

English is served at the root, other languages under a prefix (`/fr/`, `/ja/`). All text lives in
`src/i18n/<code>.ts`; `en.ts` defines the shape and the type checker flags any key missing from
another catalog. Components read it with `useI18n()` (`t` for text, `lp()` for links that keep the
current language).

To add a language: copy `en.ts` to `<code>.ts` and translate it, then add the code to `locales` and
`loaders` in `src/i18n/index.ts`. The routes, prerendered pages, `hreflang` tags, sitemap and the
header language menu follow from that list. Then generate its social preview image with
`node scripts/og/build.mjs` (see `scripts/og/README.md`).

Head tags (title, canonical, `hreflang`, Open Graph, JSON-LD) come from one list in `src/seo.ts`.
The prerender writes them into each page marked with `data-head`, and the browser updates those
same tags on navigation, so add new tags there and not in `index.html`.

## Deploy

`.github/workflows/deploy.yml` builds every push and pull request, and deploys `master` to GitHub
Pages. `public/CNAME` sets the custom domain `signerscope.com`.
