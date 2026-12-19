<script setup lang="ts">
import { site } from '@/site'
import { useI18n } from '@/i18n'
import ContactList from '@/components/ContactList.vue'
import BackerLogos from '@/components/BackerLogos.vue'
import RichText from '@/components/RichText'

const { t, lp } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <p class="eyebrow">{{ t.sponsorIntro.eyebrow }}</p>
      <h1>{{ t.sponsorIntro.title }}</h1>
      <p class="lede">{{ t.sponsorIntro.lede }}</p>
      <div class="cta">
        <a href="#contact" class="btn primary">{{ t.sponsorIntro.talk }}</a>
        <RouterLink :to="lp('/#threat')" class="btn">{{ t.sponsorIntro.watch }}</RouterLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">{{ t.sponsorIntro.whyEyebrow }}</p>
        <h2>{{ t.sponsorIntro.whyTitle }}</h2>
      </div>
      <div class="prose">
        <p>{{ t.sponsorIntro.whyP1 }}</p>
        <p>{{ t.sponsorIntro.whyP2 }}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.sponsorIntro.fundsEyebrow }}</p>
      <h2>{{ t.sponsorIntro.fundsTitle }}</h2>
      <ul class="grid needs">
        <li v-for="(n, i) in t.fundingNeeds" :key="i">
          <h3>{{ n.title }}</h3>
          <p>{{ n.body }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.sponsorIntro.benefitsEyebrow }}</p>
      <h2>{{ t.sponsorIntro.benefitsTitle }}</h2>
      <ul class="grid">
        <li v-for="(b, i) in t.sponsorIntro.benefits" :key="i">
          <h3>{{ b.title }}</h3>
          <p>{{ b.body }}</p>
        </li>
      </ul>
      <p class="independence">{{ t.common.independence }}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.sponsorIntro.stepsEyebrow }}</p>
      <h2>{{ t.sponsorIntro.stepsTitle }}</h2>
      <ol class="steps">
        <li v-for="(s, i) in t.sponsorIntro.steps" :key="i">
          <span class="n mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.body }}</p>
          </div>
        </li>
      </ol>
      <p class="alt">
        <RichText :text="t.sponsorIntro.alt">
          <template #github="{ text }">
            <a :href="site.sponsorUrl" target="_blank" rel="noopener">{{ text }}</a>
          </template>
          <template #support="{ text }">
            <RouterLink :to="lp('/support')">{{ text }}</RouterLink>
          </template>
        </RichText>
      </p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.common.currentSponsors }}</p>
      <BackerLogos />
    </div>
  </section>

  <section id="contact" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.common.contact }}</p>
      <h2>{{ t.common.talkToMark }}</h2>
      <p class="lede">{{ t.sponsorIntro.contactLede }}</p>
      <ContactList />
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

.split {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(24px, 5vw, 72px);
}

@media (max-width: 800px) {
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
}

.prose {
  display: grid;
  gap: 18px;
  color: var(--text-dim);
  font-size: 18px;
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
}

.grid p {
  color: var(--text-dim);
  font-size: 16px;
  margin-top: 8px;
}

.needs li {
  border-top: 3px solid var(--signal);
}

.steps {
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
}

.steps li {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 16px;
  padding: 20px 0;
  border-top: 1px solid var(--line-soft);
}

.steps .n {
  color: var(--signal);
  padding-top: 2px;
}

.steps p {
  color: var(--text-dim);
  font-size: 16px;
  margin-top: 4px;
}

.alt {
  margin-top: 24px;
  color: var(--text-dim);
  font-size: 15px;
}

.independence {
  margin-top: 24px;
  color: var(--text-faint);
  font-size: 14px;
  border-left: 2px solid var(--signal);
  padding-left: 14px;
  max-width: 70ch;
}
</style>
