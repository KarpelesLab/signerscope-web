<script setup lang="ts">
import { sponsors } from '@/site'
import { useI18n } from '@/i18n'
import SweepChart from '@/components/SweepChart.vue'
import ExplainerVideo from '@/components/ExplainerVideo.vue'
import RichText from '@/components/RichText'

const { t, lp } = useI18n()

// Text comes from the language catalogs, by position; only what isn't translated lives here.
const resultBad = [true, false, false]
// One state per timeline entry: the CSS class, and the key of its label in the catalogs.
const timelineStates = [
  { cls: 'explored', key: 'explored' },
  { cls: 'done', key: 'done' },
  { cls: 'done', key: 'done' },
  { cls: 'proof-of-concept', key: 'poc' },
  { cls: 'built', key: 'built' },
  { cls: 'next', key: 'next' },
  { cls: 'next', key: 'next' },
  { cls: 'next', key: 'next' },
] as const
</script>

<template>
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="status"><span class="dot" />{{ t.home.hero.status }}</p>
        <h1>{{ t.home.hero.title }}</h1>
        <p class="lede">{{ t.home.hero.lede }}</p>
        <div class="cta">
          <RouterLink :to="lp('/#how')" class="btn primary">{{ t.home.hero.how }}</RouterLink>
          <RouterLink :to="lp('/#results')" class="btn">{{ t.home.hero.results }}</RouterLink>
        </div>
      </div>
      <SweepChart class="hero-chart" />
    </div>
  </section>

  <section id="threat" class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">{{ t.home.threat.eyebrow }}</p>
        <h2>{{ t.home.threat.title }}</h2>
      </div>
      <div class="prose">
        <p>{{ t.home.threat.p1 }}</p>
        <p>{{ t.home.threat.p2 }}</p>
      </div>
    </div>
    <div class="wrap">
      <ExplainerVideo />
    </div>
  </section>

  <section id="how" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.how.eyebrow }}</p>
      <h2>{{ t.home.how.title }}</h2>
      <ol class="steps">
        <li v-for="(s, i) in t.home.how.steps" :key="i">
          <span class="n mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.body }}</p>
        </li>
      </ol>

      <div class="rule">
        <div class="rule-head">
          <p class="eyebrow">{{ t.home.how.ruleEyebrow }}</p>
          <p class="rule-note">{{ t.home.how.ruleNote }}</p>
        </div>
        <dl>
          <template v-for="[k, v] in t.home.how.rule" :key="k">
            <dt class="mono">{{ k }}</dt>
            <dd>{{ v }}</dd>
          </template>
        </dl>
      </div>
    </div>
  </section>

  <section id="results" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.results.eyebrow }}</p>
      <h2>{{ t.home.results.title }}</h2>
      <p class="lede">{{ t.home.results.lede }}</p>
      <div class="results">
        <div v-for="(r, i) in t.home.results.items" :key="i" class="result">
          <p class="value mono" :class="{ bad: resultBad[i] }">{{ r.value }}</p>
          <p class="label">{{ r.label }}</p>
          <p class="note">{{ r.note }}</p>
        </div>
      </div>
      <p class="caveat">{{ t.home.results.caveat }}</p>
    </div>
  </section>

  <section id="goal" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.goal.eyebrow }}</p>
      <h2>{{ t.home.goal.title }}</h2>
      <p class="lede">{{ t.home.goal.lede }}</p>
      <ol class="layers">
        <li v-for="(l, i) in t.home.goal.layers" :key="i">
          <span class="n mono">{{ l.n }}</span>
          <h3>{{ l.title }}</h3>
          <p>{{ l.body }}</p>
        </li>
      </ol>
    </div>
  </section>

  <section id="hardware" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.hardware.eyebrow }}</p>
      <h2>{{ t.home.hardware.title }}</h2>
      <p class="lede">{{ t.home.hardware.lede }}</p>
      <div class="boards">
        <figure>
          <img src="/img/integrated_top.webp" :alt="t.home.hardware.topAlt" width="1100" height="1100" loading="lazy" />
          <figcaption>{{ t.home.hardware.topCaption }}</figcaption>
        </figure>
        <figure>
          <img src="/img/integrated_bottom.webp" :alt="t.home.hardware.bottomAlt" width="1100" height="1100" loading="lazy" />
          <figcaption>{{ t.home.hardware.bottomCaption }}</figcaption>
        </figure>
      </div>
      <dl class="specs">
        <template v-for="[k, v] in t.home.hardware.specs" :key="k">
          <dt>{{ k }}</dt>
          <dd>{{ v }}</dd>
        </template>
      </dl>
    </div>
  </section>

  <section id="status" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.status.eyebrow }}</p>
      <h2>{{ t.home.status.title }}</h2>
      <ol class="timeline">
        <li v-for="(e, i) in t.home.status.timeline" :key="i" :class="timelineStates[i]?.cls">
          <span class="tag mono">{{ e.tag }}</span>
          <div>
            <h3>
              {{ e.title }}
              <span v-if="timelineStates[i]" class="state mono">{{ t.home.status.states[timelineStates[i].key] }}</span>
            </h3>
            <p>{{ e.body }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section id="backers" class="section">
    <div class="wrap">
      <p class="eyebrow">{{ t.home.backers.eyebrow }}</p>
      <h2>{{ t.home.backers.title }}</h2>
      <p class="lede">
        <RichText :text="t.home.backers.lede">
          <template #link="{ text }">
            <RouterLink :to="lp('/support#makers')">{{ text }}</RouterLink>
          </template>
        </RichText>
      </p>
      <ul class="backers">
        <li v-for="s in sponsors" :key="s.name">
          <a :href="s.url" target="_blank" rel="nofollow noopener" :aria-label="s.name">
            <picture>
              <source :srcset="s.logoDark" media="(prefers-color-scheme: dark)" />
              <img :src="s.logoLight" :alt="s.name" width="640" height="288" loading="lazy" />
            </picture>
          </a>
          <span v-if="s.note" class="backer-note mono">{{ t.sponsorNotes[s.note] }}</span>
        </li>
        <li class="become">
          <RouterLink :to="lp('/support')">
            <span class="plus" aria-hidden="true">+</span>
            <span>{{ t.home.backers.become }}</span>
          </RouterLink>
        </li>
      </ul>
      <p class="independence">{{ t.common.independence }}</p>
    </div>
  </section>

  <section class="section join">
    <div class="wrap join-box">
      <div>
        <h2>{{ t.home.open.title }}</h2>
        <p class="lede small">{{ t.home.open.lede }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Hero */
.hero {
  padding: clamp(48px, 8vw, 96px) 0 clamp(64px, 9vw, 104px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: center;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--signal);
  border: 1px solid color-mix(in srgb, var(--signal) 35%, transparent);
  border-radius: 99px;
  padding: 5px 12px;
  margin-bottom: 24px;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--signal) 20%, transparent);
}

h1 {
  font-size: clamp(38px, 6vw, 64px);
  font-weight: 700;
  letter-spacing: -0.035em;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

@media (max-width: 880px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Shared layouts */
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

.lede.small {
  font-size: 17px;
}

h3 {
  font-size: 19px;
  font-weight: 600;
}

/* Steps */
.steps {
  list-style: none;
  padding: 0;
  margin: 48px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}

.steps li {
  background: var(--bg-raised);
  padding: 28px;
}

.steps .n {
  color: var(--signal);
  display: block;
  margin-bottom: 18px;
}

.steps p {
  color: var(--text-dim);
  margin-top: 10px;
  font-size: 16px;
}

/* Rule */
.rule {
  margin-top: 32px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 28px;
  background: var(--bg-sunk);
}

.rule-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 24px;
  margin-bottom: 12px;
}

.rule-head .eyebrow {
  margin: 0;
}

.rule-note {
  color: var(--text-faint);
  font-size: 14px;
}

.rule dl {
  display: grid;
  grid-template-columns: max-content 1fr;
  margin: 0;
}

.rule dt,
.rule dd {
  padding: 12px 0;
  border-top: 1px solid var(--line-soft);
  margin: 0;
}

.rule dt {
  color: var(--text-faint);
  padding-right: 28px;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.08em;
  line-height: 1.9;
}

/* Results */
.results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-top: 40px;
}

.result {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 24px;
  background: var(--bg-raised);
}

.result .value {
  font-size: 26px;
  font-weight: 500;
  color: var(--signal);
  letter-spacing: -0.02em;
}

.result .value.bad {
  color: var(--alert);
}

.result .label {
  margin-top: 10px;
  font-weight: 600;
  font-size: 15px;
}

.result .note {
  color: var(--text-faint);
  font-size: 14px;
  margin-top: 4px;
}

.caveat {
  margin-top: 24px;
  color: var(--text-faint);
  font-size: 14px;
  max-width: 70ch;
  border-left: 2px solid var(--warn);
  padding-left: 14px;
}

/* Goal */
.layers {
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.layers li {
  border: 1px solid var(--line);
  border-top: 3px solid var(--signal);
  border-radius: var(--radius);
  background: var(--bg-raised);
  padding: 28px;
}

.layers .n {
  display: block;
  color: var(--signal);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.layers p {
  color: var(--text-dim);
  font-size: 16px;
  margin-top: 10px;
}

/* Hardware */
.boards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 40px;
}

.boards figure {
  margin: 0;
}

.boards img {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
  border: 1px solid var(--line);
}

.boards figcaption {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-faint);
  margin-top: 10px;
}

.specs {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0 32px;
  margin: 40px 0 0;
}

.specs dt,
.specs dd {
  margin: 0;
  padding: 14px 0;
  border-top: 1px solid var(--line-soft);
}

.specs dt {
  font-weight: 600;
}

.specs dd {
  color: var(--text-dim);
}

@media (max-width: 560px) {
  .specs,
  .rule dl {
    grid-template-columns: 1fr;
  }
  .specs dd,
  .rule dd {
    border-top: 0;
    padding-top: 0;
  }
}

/* Timeline */
.timeline {
  list-style: none;
  margin: 40px 0 0;
  padding: 0;
}

.timeline li {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 24px;
  padding: 20px 0;
  border-top: 1px solid var(--line-soft);
}

.timeline .tag {
  color: var(--text-faint);
  padding-top: 2px;
}

.timeline h3 {
  font-size: 17px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.timeline p {
  color: var(--text-dim);
  font-size: 16px;
  margin-top: 4px;
}

.state {
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 99px;
  border: 1px solid var(--line);
  color: var(--text-faint);
}

.done .state,
.built .state {
  color: var(--signal);
  border-color: color-mix(in srgb, var(--signal) 40%, transparent);
}

.proof-of-concept .state {
  color: #06120c;
  background: var(--signal);
  border-color: var(--signal);
}

.next .state {
  color: var(--warn);
  border-color: color-mix(in srgb, var(--warn) 40%, transparent);
}

@media (max-width: 560px) {
  .timeline li {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}

/* Backers */
.backers {
  list-style: none;
  margin: 40px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.backers li {
  position: relative;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-raised);
  aspect-ratio: 16 / 8;
  transition: border-color 0.15s;
}

.backers li:hover {
  border-color: var(--signal-dim);
}

.backers a {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 8px 24px;
  text-decoration: none;
}

.backers img {
  width: 100%;
  max-width: 240px;
  height: auto;
}

.backer-note {
  position: absolute;
  top: 12px;
  left: 14px;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--signal);
}

.backers .become {
  border-style: dashed;
  background: transparent;
}

.become a {
  flex-direction: column;
  gap: 6px;
  color: var(--text-dim);
  font-weight: 600;
  font-size: 15px;
}

.become .plus {
  font-size: 28px;
  font-weight: 400;
  line-height: 1;
  color: var(--signal);
}

.independence {
  margin-top: 24px;
  color: var(--text-faint);
  font-size: 14px;
  border-left: 2px solid var(--signal);
  padding-left: 14px;
  max-width: 70ch;
}

/* Join */
.join-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px 48px;
}
</style>
