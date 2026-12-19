<script setup lang="ts">
import { explainer, site } from '@/site'
import { useI18n } from '@/i18n'
import ContactList from '@/components/ContactList.vue'
import RichText from '@/components/RichText'

const { t, lp } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <p class="eyebrow">{{ t.about.eyebrow }}</p>
      <h1>{{ t.about.title }}</h1>
      <p class="lede">{{ t.about.lede }}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">{{ t.about.founderEyebrow }}</p>
        <h2>{{ site.founder.name }}</h2>
      </div>
      <div class="prose">
        <p>{{ t.about.founderP1 }}</p>
        <p>
          <RichText :text="t.about.founderP2">
            <template #link="{ text }">
              <a :href="site.founder.x" target="_blank" rel="noopener">{{ text }}</a>
            </template>
          </RichText>
        </p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">{{ t.about.companyEyebrow }}</p>
        <h2>{{ site.company.name }}</h2>
      </div>
      <dl class="facts">
        <dt>{{ t.about.location }}</dt>
        <dd>{{ t.about.locationValue }}</dd>
        <dt>{{ t.about.project }}</dt>
        <dd>{{ t.about.projectValue }}</dd>
        <dt>{{ t.common.contact }}</dt>
        <dd><a href="mailto:mark@klb.jp?subject=SignerScope">mark@klb.jp</a></dd>
      </dl>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.about.principlesEyebrow }}</p>
      <h2>{{ t.about.principlesTitle }}</h2>
      <ul class="grid">
        <li v-for="(p, i) in t.about.principles" :key="i">
          <h3>{{ p.title }}</h3>
          <p>{{ p.body }}</p>
        </li>
      </ul>
      <p class="credits">
        <RichText :text="t.about.credits">
          <template #credit="{ text }">
            <a :href="explainer.creditUrl" target="_blank" rel="noopener">{{ text }}</a>
          </template>
          <template #sponsors="{ text }">
            <RouterLink :to="lp('/#backers')">{{ text }}</RouterLink>
          </template>
        </RichText>
      </p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.common.contact }}</p>
      <h2>{{ t.about.contactTitle }}</h2>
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

.facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0 28px;
  margin: 0;
}

.facts dt,
.facts dd {
  margin: 0;
  padding: 14px 0;
  border-top: 1px solid var(--line-soft);
}

.facts dt {
  font-weight: 600;
}

.facts dd {
  color: var(--text-dim);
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
  border-top: 3px solid var(--signal);
  border-radius: var(--radius);
  background: var(--bg-raised);
  padding: 24px;
}

.grid p {
  color: var(--text-dim);
  font-size: 16px;
  margin-top: 8px;
}

.credits {
  margin-top: 24px;
  color: var(--text-faint);
  font-size: 14px;
}
</style>
