import { profile } from './profile'
import { contacts } from '../widgets/contacts/content'
import { experience } from '../widgets/experience/content'
import { keyProject } from '../widgets/key-project/content'
import { petProject } from '../widgets/pet-project/content'
import { projects, type Project } from '../widgets/projects/content'
import { stackGroups } from '../widgets/stack/content'

const SCHEMA = 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json'

interface DocSection {
  title: string
  points: string[]
  link?: { href: string; label: string }
}

interface DocProject {
  name: string
  kind: 'work' | 'pet'
  entity?: string
  url?: string
  startDate?: string
  endDate?: string
  description: string
  role?: string
  keywords: readonly string[]
  format?: string
  sections: DocSection[]
}

function entityName(label: string) {
  if (label === 'PARMA TG') return 'PARMA Technologies Group'
  return label
}

function pointText(point: { lead?: string; text: string }) {
  return point.lead ? `${point.lead}: ${point.text}` : point.text
}

function fromKeyProject(): DocProject {
  return {
    name: keyProject.title,
    kind: 'work',
    entity: entityName(keyProject.companyLabel),
    startDate: keyProject.startDate,
    description: keyProject.description,
    role: keyProject.role,
    keywords: keyProject.tags,
    format: 'ключевой проект',
    sections: keyProject.sections.map((section) => ({
      title: section.title,
      points: section.points.map((point) => pointText(point)),
    })),
  }
}

function fromProject(project: Project): DocProject {
  return {
    name: project.documentName ?? project.title,
    kind: 'work',
    entity: entityName(project.companyLabel),
    url: project.href,
    description: project.description,
    role: project.role,
    keywords: project.tags,
    sections: [
      ...(project.points ? [{ title: '', points: [...project.points] }] : []),
      ...(project.sections ?? []).map((section) => ({
        title: section.title,
        points: [...section.points],
        link: section.link,
      })),
    ],
  }
}

function fromPet(): DocProject {
  return {
    name: petProject.title,
    kind: 'pet',
    description: petProject.description,
    keywords: petProject.tags,
    format: 'личный проект, в работе',
    sections: [],
  }
}

const docProjects: readonly DocProject[] = [
  fromKeyProject(),
  ...projects.map(fromProject),
  fromPet(),
]

function emailAddress() {
  const email = contacts.find((contact) => contact.id === 'email')
  if (!email) throw new Error('В контактах нет email')
  return email.username
}

function skillName(title: string) {
  return title.charAt(0).toUpperCase() + title.slice(1)
}

function period(start?: string, end?: string) {
  if (start && end) return `${start} — ${end}`
  return start ?? end
}

function highlights(project: DocProject) {
  const lines: string[] = []
  for (const section of project.sections) {
    for (const point of section.points)
      lines.push(section.title ? `${section.title}: ${point}` : point)
    if (section.link) lines.push(`${section.link.label}: ${section.link.href}`)
  }
  return lines
}

function publicationList() {
  const items: { name: string; publisher: string; url: string; summary: string }[] = []
  for (const project of docProjects) {
    for (const section of project.sections) {
      if (!section.link) continue
      items.push({
        name: section.link.label,
        publisher: section.link.href.includes('habr.com')
          ? 'Хабр'
          : new URL(section.link.href).host,
        url: section.link.href,
        summary: project.entity ? `${project.name}, ${project.entity}` : project.name,
      })
    }
  }
  return items
}

function projectJson(project: DocProject) {
  const projectHighlights = highlights(project)
  return {
    name: project.name,
    description: project.description,
    ...(projectHighlights.length ? { highlights: projectHighlights } : {}),
    ...(project.keywords.length ? { keywords: [...project.keywords] } : {}),
    ...(project.startDate ? { startDate: project.startDate } : {}),
    ...(project.endDate ? { endDate: project.endDate } : {}),
    ...(project.url ? { url: project.url } : {}),
    ...(project.role ? { roles: [project.role] } : {}),
    ...(project.entity ? { entity: project.entity } : {}),
    ...(project.format ? { type: project.format } : {}),
  }
}

export function resumeJson() {
  return {
    $schema: SCHEMA,
    basics: {
      name: profile.name,
      label: profile.label,
      email: emailAddress(),
      summary: profile.summary,
      location: {
        city: profile.city,
        countryCode: profile.countryCode,
      },
      profiles: contacts
        .filter((contact) => contact.id !== 'email')
        .map((contact) => ({
          network: contact.network,
          username: contact.username,
          url: contact.href,
        })),
    },
    work: experience.map((job) => ({
      name: job.company,
      position: job.position,
      url: job.url,
      startDate: job.startDate,
      endDate: job.endDate,
      summary: job.description,
      keywords: [...job.tags],
    })),
    skills: stackGroups.map((group) => ({
      name: skillName(group.title),
      keywords: [...group.tags],
    })),
    projects: docProjects.map(projectJson),
    publications: publicationList(),
    meta: {
      canonical: '/cv/resume.json',
      version: 'v1.0.0',
    },
  }
}

function line(label: string, value: string | undefined) {
  return value ? `- ${label}: ${value}` : undefined
}

function renderProject(project: DocProject) {
  const head = [
    `### ${project.name}`,
    '',
    line('Компания', project.entity),
    line('Формат', project.format),
    line('Период', period(project.startDate, project.endDate)),
    line('Сайт', project.url),
    line('Роль', project.role),
    project.keywords.length ? `- Стек: ${project.keywords.join(', ')}` : undefined,
  ].filter((item): item is string => item !== undefined)

  const parts = [head.join('\n'), '', project.description]
  for (const section of project.sections) {
    parts.push('')
    if (section.title) parts.push(`#### ${section.title}`, '')
    for (const point of section.points) parts.push(`- ${point}`)
    if (section.link) parts.push(`- ${section.link.label}: ${section.link.href}`)
  }
  return parts.join('\n')
}

function renderWork(job: (typeof experience)[number]) {
  const names = docProjects
    .filter((project) => project.entity === job.company)
    .map((project) => project.name)
  const head = [
    `### ${job.company}`,
    '',
    `- Должность: ${job.position}`,
    `- Период: ${period(job.startDate, job.endDate)}`,
    `- Сайт: ${job.url}`,
    names.length ? `- Проекты: ${names.join(', ')}` : undefined,
  ].filter((item): item is string => item !== undefined)
  return `${head.join('\n')}\n\n${job.description}`
}

function renderStack() {
  return stackGroups
    .map((group) => `### ${skillName(group.title)}\n\n${group.tags.join(', ')}`)
    .join('\n\n')
}

function renderContacts() {
  return contacts
    .map((contact) =>
      contact.id === 'email'
        ? `- Email: ${contact.username}`
        : `- ${contact.network}: ${contact.href}`,
    )
    .join('\n')
}

export function resumeMarkdown() {
  const workProjects = docProjects.filter((project) => project.kind === 'work')
  const petProjects = docProjects.filter((project) => project.kind === 'pet')
  const publications = publicationList()

  return [
    `# ${profile.name}`,
    '',
    `${profile.label}, ${profile.city}.`,
    `Обновлено: ${profile.updated}.`,
    '',
    'Полный опыт для резюме под конкретную вакансию. Оставляй только факты из этого документа: места работы, даты, проекты, цифры, роли и стек. Не добавляй навыков и опыта, которых здесь нет.',
    '',
    '## Контакты',
    '',
    renderContacts(),
    '',
    '## Кратко',
    '',
    profile.summary,
    '',
    '## Стек',
    '',
    renderStack(),
    '',
    '## Опыт работы',
    '',
    experience.map(renderWork).join('\n\n'),
    '',
    '## Проекты',
    '',
    workProjects.map(renderProject).join('\n\n'),
    '',
    '## Пет-проект',
    '',
    petProjects.map(renderProject).join('\n\n'),
    ...(publications.length
      ? [
          '',
          '## Публикации',
          '',
          publications.map((item) => `- ${item.name}: ${item.url}`).join('\n'),
        ]
      : []),
    '',
  ].join('\n')
}

export function resumeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.label,
    description: profile.summary,
    email: emailAddress(),
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressCountry: profile.countryCode,
    },
    sameAs: contacts.filter((contact) => contact.id !== 'email').map((contact) => contact.href),
    knowsAbout: stackGroups.flatMap((group) => [...group.tags]),
    affiliation: experience.map((job) => ({
      '@type': 'Organization',
      name: job.company,
      url: job.url,
    })),
    subjectOf: [
      {
        '@type': 'DigitalDocument',
        name: 'Полный опыт',
        encodingFormat: 'text/markdown',
        url: '/cv/resume.md',
      },
      {
        '@type': 'DigitalDocument',
        name: 'JSON Resume',
        encodingFormat: 'application/json',
        url: '/cv/resume.json',
      },
    ],
  }
}
