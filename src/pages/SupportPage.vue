<script setup lang="ts">
import { site } from '@/site'
import { useI18n } from '@/i18n'
import ContactList from '@/components/ContactList.vue'
import BackerLogos from '@/components/BackerLogos.vue'

const { t } = useI18n()

// Where each "way to contribute" leads, in the order of support.ways in the language catalogs.
const wayLinks = [
  { href: site.sponsorUrl, external: true },
  { href: '#contact', external: false },
  { href: '#contact', external: false },
  { href: '#contact', external: false },
]
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <p class="eyebrow">{{ t.support.eyebrow }}</p>
      <h1>{{ t.support.title }}</h1>
      <p class="lede">{{ t.support.lede }}</p>
      <div class="cta">
        <a href="#contact" class="btn primary">{{ t.support.contactUs }}</a>
        <a :href="site.sponsorUrl" class="btn" target="_blank" rel="noopener">GitHub Sponsors</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.support.costsEyebrow }}</p>
      <h2>{{ t.support.costsTitle }}</h2>
      <ul class="grid costs">
        <li v-for="(c, i) in t.fundingNeeds" :key="i">
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.support.waysEyebrow }}</p>
      <h2>{{ t.support.waysTitle }}</h2>
      <ul class="grid ways">
        <li v-for="(w, i) in t.support.ways" :key="i">
          <h3>{{ w.title }}</h3>
          <p>{{ w.body }}</p>
          <a
            :href="wayLinks[i]?.href ?? '#contact'"
            class="more"
            v-bind="wayLinks[i]?.external ? { target: '_blank', rel: 'noopener' } : {}"
          >
            {{ w.action }} →
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section id="makers" class="section">
    <div class="wrap makers">
      <div>
        <p class="eyebrow">{{ t.support.makersEyebrow }}</p>
        <h2>{{ t.support.makersTitle }}</h2>
      </div>
      <div class="prose">
        <p>{{ t.support.makersBody }}</p>
        <a href="#contact" class="btn primary">{{ t.support.makersAction }}</a>
      </div>
    </div>
  </section>

  <section id="contact" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.common.contact }}</p>
      <h2>{{ t.common.talkToMark }}</h2>
      <p class="lede">{{ t.support.contactLede }}</p>
      <ContactList />
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.common.currentSponsors }}</p>
      <BackerLogos />
      <p class="independence">{{ t.common.independence }} {{ t.support.named }}</p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: clamp(48px, 8vw, 96px) 0 clamp(56px, 8vw, 88px);
}

h1 {
  font-size: clamp(36px, 5.5vw, 60px);
  font-weight: 700;
  letter-spacing: -0.035em;
  max-width: 18ch;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

h3 {
  font-size: 18px;
  font-weight: 600;
}

.grid {
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.grid li {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-raised);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.grid p {
  color: var(--text-dim);
  font-size: 16px;
}

.costs li {
  border-top: 3px solid var(--signal);
}

.ways .more {
  margin-top: auto;
  padding-top: 12px;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
}

.makers {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(24px, 5vw, 72px);
}

.makers .prose {
  display: grid;
  gap: 18px;
  justify-items: start;
  color: var(--text-dim);
  font-size: 18px;
}

@media (max-width: 800px) {
  .makers {
    grid-template-columns: minmax(0, 1fr);
  }
}

.independence {
  margin-top: 16px;
  color: var(--text-faint);
  font-size: 14px;
  border-left: 2px solid var(--signal);
  padding-left: 14px;
  max-width: 70ch;
}
</style>
