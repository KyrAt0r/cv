<script setup lang="ts">
import { techTagIcons } from '@/assets/icons/tech'
import Card from '@/ui-kit/card'
import Section from '@/ui-kit/section'
import TagList from '@/ui-kit/tag-list'
import { stackGroups } from './content'
</script>

<template>
  <Section title="// стек">
    <Card class="skills-card">
      <section v-for="group in stackGroups" :key="group.title" class="skills-group">
        <h3 class="skills-group__title">// {{ group.title }}</h3>
        <TagList :tags="group.tags" :icons="techTagIcons" />
      </section>
    </Card>
  </Section>
</template>

<style scoped>
.skills-group + .skills-group {
  margin-top: 18px;
}

.skills-group__title {
  margin: 0;
  color: var(--dim);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.skills-card :deep(.ui-tag-list) {
  margin-top: 8px;
}
</style>
