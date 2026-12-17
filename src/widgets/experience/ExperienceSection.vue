<script setup lang="ts">
import { companies } from '@/assets/companies'
import Section from '@/ui-kit/section'
import { experience } from './content'
import ExperienceCard from './ExperienceCard.vue'

const jobs = experience.map((item) => ({
  company: item.company,
  brand: companies[item.brand],
  date: item.date,
  description: item.description,
  tags: item.tags,
}))
</script>

<template>
  <Section title="// опыт работы">
    <ExperienceCard
      v-for="item in jobs"
      :key="item.company"
      :company="item.company"
      :brand="item.brand"
      :date="item.date"
      :description="item.description"
      :tags="item.tags"
    />
  </Section>
</template>
