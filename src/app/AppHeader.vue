<script setup lang="ts">
import Heading from '@/ui-kit/heading'
import { profile } from './profile'

const { name, summary } = profile
</script>

<template>
  <Heading :level="1" class="page-title">{{ name }}</Heading>
  <p class="sub">{{ summary }}</p>
</template>

<style scoped>
.page-title {
  margin-bottom: 8px;
}

.sub {
  max-width: 560px;
  margin: 0 0 56px;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.6;
  text-shadow:
    0 0 5px #000,
    0 0 5px #000,
    0 0 5px #000;
}
</style>
