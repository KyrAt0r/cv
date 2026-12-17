<script setup lang="ts">
import { computed, ref } from 'vue'
import { techTagIcons } from '@/assets/icons/tech'
import { keyProject } from './content'
import calendarShot from '@/assets/potok/calendar.png'
import companyShot from '@/assets/potok/company.png'
import integrationsShot from '@/assets/potok/integrations.png'
import knowledgeShot from '@/assets/potok/knowledge.png'
import mailingsShot from '@/assets/potok/mailings.png'
import meetingsShot from '@/assets/potok/meetings.png'
import profileShot from '@/assets/potok/profile.png'
import templatesShot from '@/assets/potok/templates.png'
import Card from '@/ui-kit/card'
import Heading from '@/ui-kit/heading'
import List from '@/ui-kit/list'
import Section from '@/ui-kit/section'
import TagList from '@/ui-kit/tag-list'

const shots = [
  { src: calendarShot, alt: 'Календарь' },
  { src: meetingsShot, alt: 'Мои встречи' },
  { src: profileShot, alt: 'Профиль' },
  { src: companyShot, alt: 'Компания' },
  { src: templatesShot, alt: 'Шаблоны' },
  { src: mailingsShot, alt: 'Рассылки' },
  { src: integrationsShot, alt: 'Интеграции' },
  { src: knowledgeShot, alt: 'База знаний' },
]

const shotIndex = ref(0)

const currentShot = computed(() => shots[shotIndex.value]!)

function stepShot(delta: number) {
  shotIndex.value = (shotIndex.value + delta + shots.length) % shots.length
}
</script>

<template>
  <Section title="// ключевой проект">
    <Card>
      <template #header>{{ keyProject.title }}</template>
      <template #header-additional
        >{{ keyProject.companyLabel }} · {{ keyProject.periodLabel }}</template
      >
      <p>{{ keyProject.description }}</p>
      <p>
        <strong>Моя роль:</strong>
        {{ keyProject.role }}
      </p>

      <section
        v-for="block in keyProject.sections"
        :key="block.title"
        class="case-section"
        :class="{ pride: block.pride }"
      >
        <Heading :level="3">{{ block.title }}</Heading>
        <List>
          <li v-for="(point, index) in block.points" :key="index">
            <template v-if="point.lead"><strong>{{ point.lead }}:</strong> </template
            >{{ point.text }}
          </li>
        </List>
      </section>

      <template #footer>
        <TagList :icons="techTagIcons" :tags="keyProject.tags" />
      </template>
      <template #screenshot>
        <div class="shots">
          <img :src="currentShot.src" :alt="currentShot.alt" />
          <div class="shots__bar">
            <button type="button" aria-label="Предыдущий скриншот" @click="stepShot(-1)">←</button>
            <button
              v-for="(shot, index) in shots"
              :key="shot.alt"
              type="button"
              class="shots__dot"
              :class="{ 'is-active': index === shotIndex }"
              :aria-label="shot.alt"
              :aria-current="index === shotIndex ? 'true' : undefined"
              @click="shotIndex = index"
            />
            <button type="button" aria-label="Следующий скриншот" @click="stepShot(1)">→</button>
          </div>
        </div>
      </template>
    </Card>
  </Section>
</template>

<style scoped>
.case-section {
  padding-top: 22px;
  margin-top: 28px;
  border-top: 1px solid var(--line);
}

.pride {
  border-top-color: var(--fg);
}

.shots {
  display: grid;
  gap: 10px;
}

.shots img {
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.shots__bar {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
}

.shots__bar button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dim);
  font: inherit;
  cursor: pointer;
}

.shots__bar .shots__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--fg) 40%, transparent);
}

.shots__bar .shots__dot.is-active {
  background: var(--fg);
}
</style>
