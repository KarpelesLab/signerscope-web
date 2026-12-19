<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/site'
import { barePath, localePath, locales, useI18n } from '@/i18n'
import BrandMark from './BrandMark.vue'

const route = useRoute()
const { locale, t, lp } = useI18n()

// The current page in each language.
const languages = computed(() =>
  locales.map((l) => ({ ...l, to: localePath(l.code, barePath(route)) + route.hash })),
)

const menu = ref<HTMLDetailsElement>()
watch(
  () => route.fullPath,
  () => menu.value?.removeAttribute('open'),
)
</script>

<template>
  <header class="header">
    <div class="wrap bar">
      <RouterLink :to="lp('/')" class="brand" :aria-label="t.header.home">
        <BrandMark />
        <span>{{ site.name }}</span>
      </RouterLink>
      <nav :aria-label="t.header.main">
        <RouterLink :to="lp('/#how')">{{ t.header.how }}</RouterLink>
        <RouterLink :to="lp('/#results')">{{ t.header.results }}</RouterLink>
        <RouterLink :to="lp('/#status')">{{ t.header.status }}</RouterLink>
        <RouterLink :to="lp('/#backers')">{{ t.header.sponsors }}</RouterLink>
        <RouterLink :to="lp('/support')" class="cta">{{ t.header.support }}</RouterLink>
        <details ref="menu" class="lang">
          <summary :aria-label="t.header.language" class="mono">{{ locale.toUpperCase() }}</summary>
          <ul>
            <li v-for="l in languages" :key="l.code">
              <RouterLink
                :to="l.to"
                :lang="l.code"
                :hreflang="l.code"
                :aria-current="l.code === locale ? 'true' : undefined"
              >
                {{ l.label }}
              </RouterLink>
            </li>
          </ul>
        </details>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line-soft);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  text-decoration: none;
  font-weight: 700;
  letter-spacing: -0.01em;
  font-size: 18px;
}

nav {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 28px);
  font-size: 15px;
  white-space: nowrap;
}

nav a {
  color: var(--text-dim);
  text-decoration: none;
}

nav a:hover {
  color: var(--text);
}

nav .cta {
  color: var(--signal);
  font-weight: 600;
}

.lang {
  position: relative;
}

.lang summary {
  list-style: none;
  cursor: pointer;
  color: var(--text-dim);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  letter-spacing: 0.06em;
  user-select: none;
}

.lang summary::-webkit-details-marker {
  display: none;
}

.lang summary:hover,
.lang[open] summary {
  color: var(--text);
  border-color: var(--signal-dim);
}

.lang ul {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  margin: 0;
  padding: 6px;
  list-style: none;
  min-width: 140px;
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.lang li a {
  display: block;
  padding: 7px 10px;
  border-radius: 5px;
}

.lang li a:hover {
  background: var(--bg-sunk);
}

.lang li a[aria-current] {
  color: var(--signal);
}

@media (max-width: 640px) {
  nav > a:not(:first-child):not(.cta) {
    display: none;
  }
}

@media (max-width: 460px) {
  nav > a:not(.cta) {
    display: none;
  }
}
</style>
