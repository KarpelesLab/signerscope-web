<script setup lang="ts">
import { useI18n } from '@/i18n'

const { t, lp } = useI18n()
</script>

<template>
  <section class="nf wrap">
    <p class="eyebrow">{{ t.notFound.eyebrow }}</p>
    <h1>{{ t.notFound.title }}</h1>
    <RouterLink :to="lp('/')" class="btn primary">{{ t.notFound.back }}</RouterLink>
  </section>
</template>

<style scoped>
.nf {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
}

h1 {
  font-size: clamp(32px, 5vw, 52px);
}
</style>
