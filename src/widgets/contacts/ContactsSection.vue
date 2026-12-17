<script setup lang="ts">
import { github, gmail, telegram, vk } from '@/assets/icons/links'
import Card from '@/ui-kit/card'
import Link from '@/ui-kit/link'
import Section from '@/ui-kit/section'
import { contacts } from './content'

const icons = { github, telegram, vk, email: gmail } as const

const contactLinks = contacts.map((contact) => ({
  href: contact.href,
  label: contact.label,
  icon: icons[contact.id],
}))
</script>

<template>
  <Section title="// контакты">
    <Card class="contacts">
      <template v-for="(contact, index) in contactLinks" :key="contact.href">
        <template v-if="index > 0"> · </template>
        <Link :href="contact.href" :icon="contact.icon">{{ contact.label }}</Link>
      </template>
    </Card>
  </Section>
</template>
