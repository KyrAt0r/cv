<script setup lang="ts">
import { techTagIcons } from '@/assets/icons/tech'
import screenshotUrl from '@/assets/pet-project.png'
import Card from '@/ui-kit/card'
import Section from '@/ui-kit/section'
import TagList from '@/ui-kit/tag-list'
import { petProject } from './content'
</script>

<template>
  <Section title="// пет-проект">
    <Card>
      <template #header>{{ petProject.title }}</template>
      <template #header-additional>{{ petProject.status }}</template>
      <p>{{ petProject.description }}</p>
      <template #footer>
        <TagList :icons="techTagIcons" :tags="petProject.tags" />
      </template>
      <template #screenshot>
        <img
          class="shot"
          :src="screenshotUrl"
          alt="Обзор портфеля: стоимость, динамика за год, структура и позиции"
        />
      </template>
    </Card>
  </Section>
</template>

<style scoped>
.shot {
  border: 1px solid rgba(255, 255, 255, 0.16);
}
</style>
