<script setup lang="ts">
import { profile } from './profile'

const { name, updated } = profile
</script>

<template>
  <footer class="page-footer">{{ name }} · {{ updated }}</footer>
</template>

<style scoped>
.page-footer {
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  color: var(--dim);
  font-size: 13px;
  text-shadow:
    0 0 5px #000,
    0 0 5px #000,
    0 0 5px #000;
}
</style>
