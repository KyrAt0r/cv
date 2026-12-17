<script setup lang="ts">
import { computed, ref } from 'vue'
import { techTagIcons } from '@/assets/icons/tech'
import dashboardShot from '@/assets/triooo/dashboard.png'
import trainingShot from '@/assets/triooo/training.png'
import Card from '@/ui-kit/card'
import Heading from '@/ui-kit/heading'
import Link from '@/ui-kit/link'
import List from '@/ui-kit/list'
import Section from '@/ui-kit/section'
import TagList from '@/ui-kit/tag-list'
import { projects } from './content'

const shots = [
  { src: trainingShot, alt: 'Моё обучение' },
  { src: dashboardShot, alt: 'Панель мониторинга' },
]

const shotIndex = ref(0)

const currentShot = computed(() => shots[shotIndex.value]!)

function stepShot(delta: number) {
  shotIndex.value = (shotIndex.value + delta + shots.length) % shots.length
}
</script>

<template>
  <Section title="// проекты">
    <Card v-for="project in projects" :key="project.id">
      <template #header>
        <Link v-if="project.href" :href="project.href">{{ project.title }}</Link>
        <template v-else>{{ project.title }}</template>
      </template>
      <template #header-additional>
        {{ project.companyLabel }}
        <template v-if="project.extra">
          <span aria-hidden="true"> · </span>
          <Link :href="project.extra.href">{{ project.extra.label }}</Link>
        </template>
      </template>
      <p>{{ project.description }}</p>
      <p v-if="project.role">
        <strong>Моя роль:</strong>
        {{ project.role }}
      </p>
      <List v-if="project.points">
        <li v-for="point in project.points" :key="point">{{ point }}</li>
      </List>
      <section
        v-for="block in project.sections"
        :key="block.title"
        class="case-section"
        :class="{ pride: block.pride }"
      >
        <Heading :level="3">{{ block.title }}</Heading>
        <List>
          <li v-for="point in block.points" :key="point">{{ point }}</li>
        </List>
        <p v-if="block.link">
          <Link :href="block.link.href">{{ block.link.label }}</Link>
        </p>
      </section>
      <template #footer>
        <TagList :icons="techTagIcons" :tags="project.tags" />
      </template>
      <template v-if="project.screenshot" #screenshot>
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
