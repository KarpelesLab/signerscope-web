<script setup lang="ts">
import { site } from '@/site'
import { useI18n } from '@/i18n'
import BrandMark from './BrandMark.vue'

const { t, lp } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="wrap row">
      <div class="brand">
        <BrandMark />
        <span>{{ site.name }}</span>
      </div>
      <p class="note">{{ t.footer.note }}</p>
      <div class="links">
        <RouterLink :to="lp('/about')">{{ t.footer.about }}</RouterLink>
        <RouterLink :to="lp('/support')" class="support">{{ t.footer.support }}</RouterLink>
      </div>
      <p class="legal">© {{ year }} {{ site.company.name }}, {{ t.common.city }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line-soft);
  padding: 40px 0 56px;
  font-size: 14px;
  color: var(--text-faint);
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px 40px;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  font-weight: 700;
}

.note {
  max-width: 46ch;
}

.links {
  display: flex;
  gap: 24px;
  align-items: center;
}

.links a {
  color: var(--text-dim);
  text-decoration: none;
}

.legal {
  flex-basis: 100%;
  font-size: 13px;
}

.links .support {
  color: var(--signal);
  font-weight: 600;
  text-decoration: none;
}
</style>
