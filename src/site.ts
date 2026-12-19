// Central place for links and facts that appear across the site. Translatable text lives in
// src/i18n; entries here carry a key into the catalogs where they need a label.
export const site = {
  name: 'SignerScope',
  url: 'https://signerscope.com',
  // Social preview card, one per language: public/og.png (English) and public/og.<locale>.png.
  // Bump ?v= after changing the image so social networks fetch it again.
  ogImage: '/og.png?v=2',
  ogImageLocalized: (locale: string) => `/og.${locale}.png?v=1`,
  sponsorUrl: 'https://github.com/sponsors/KarpelesLab',
  contacts: [
    { label: 'X', handle: '@MagicalTux', url: 'https://x.com/MagicalTux', note: 'x' },
    { label: 'Telegram', handle: '@mkarpeles', url: 'https://t.me/mkarpeles', note: 'telegram' },
    { label: 'Email', handle: 'mark@klb.jp', url: 'mailto:mark@klb.jp?subject=SignerScope', note: 'email' },
  ],
  themeColor: '#0c1110',
  company: { name: 'Karpeles Lab Inc.', city: 'Tokyo', country: 'JP' },
  founder: { name: 'Mark Karpeles', x: 'https://x.com/MagicalTux' },
} as const

export interface Sponsor {
  name: string
  url: string
  // Monochrome logotypes per the sponsor's brand rules: dark logo on light, light logo on dark.
  logoLight: string
  logoDark: string
  // Key into sponsorNotes in the language catalogs.
  note?: 'first'
}

export const sponsors: Sponsor[] = [
  {
    name: 'OneKey',
    url: 'https://onekey.so/',
    logoLight: '/partners/onekey-black.svg?v=1',
    logoDark: '/partners/onekey-white.svg?v=1',
    note: 'first',
  },
]

export interface ExplainerVideo {
  lang: string
  label: string
  title: string
  src: string
  poster: string
  duration: string // ISO 8601, for structured data
}

// Implant explainer animation by Tibane Labs, one widescreen cut per narration language.
export const explainer = {
  uploadDate: '2026-11-07',
  credit: 'Tibane Labs',
  creditUrl: 'https://www.tibane.net/research/ledger-nano-x-implant',
  videos: [
    { lang: 'en', label: 'English', title: 'A spy inside your hardware wallet', duration: 'PT1M48S' },
    { lang: 'fr', label: 'Français', title: 'Un espion dans votre hardware wallet', duration: 'PT1M58S' },
    { lang: 'ja', label: '日本語', title: 'ハードウェアウォレットに潜むスパイ', duration: 'PT2M27S' },
    { lang: 'ko', label: '한국어', title: '하드웨어 지갑 속의 스파이', duration: 'PT2M5S' },
  ].map((v) => ({
    ...v,
    // Bump ?v= after re-encoding so the Cloudflare cache picks up the new files.
    src: `/video/implant-explainer.${v.lang}.mp4?v=1`,
    poster: `/video/poster.${v.lang}.webp?v=1`,
  })) as ExplainerVideo[],
}

export function ogImagePath(locale: string) {
  return locale === 'en' ? site.ogImage : site.ogImageLocalized(locale)
}
