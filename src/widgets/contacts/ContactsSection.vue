<script setup lang="ts">
import { github, gmail, telegram, vk } from '@/assets/icons/links'
import Card from '@/ui-kit/card'
import Link from '@/ui-kit/link'
import Section from '@/ui-kit/section'
import { contacts } from './content'

const icons = { github, telegram, vk, email: gmail } as const
</script>

<template>
  <Section title="// контакты">
    <Card class="contacts">
      <template v-for="(contact, index) in contacts" :key="contact.href">
        <template v-if="index > 0"> · </template>
        <Link :href="contact.href" :icon="icons[contact.id]">{{ contact.label }}</Link>
      </template>
    </Card>
  </Section>
</template>
