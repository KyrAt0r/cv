import { describe, expect, it } from 'vite-plus/test'
import { profile } from './profile'
import { resumeJson, resumeJsonLd, resumeMarkdown } from './resume-document'

describe('resume-document', () => {
  it('собирает весь опыт в JSON Resume и Markdown', () => {
    const json = resumeJson()
    const markdown = resumeMarkdown()

    expect(json.basics).toMatchObject({
      name: profile.name,
      email: 'seldpodiiiyboi@gmail.com',
    })
    expect(json.basics.summary).toContain('68%')
    expect(json.work.map((job) => [job.name, job.startDate, job.endDate])).toEqual([
      ['SoftMall', '2026-03', '2026-11'],
      ['PARMA Technologies Group', '2019-07', '2026-02'],
    ])
    expect(json.projects).toHaveLength(11)
    expect(new Set(json.projects.map((project) => project.name)).size).toBe(json.projects.length)
    expect(json.skills.map((skill) => skill.name)).toContain('Фреймворки и языки')
    expect(json.publications.map((item) => item.url)).toContain(
      'https://habr.com/ru/articles/920406/',
    )

    const potok = json.projects.find((project) => project.name === 'Поток')
    expect(potok?.highlights?.join('\n')).toContain(
      'Встречи и календарь: создание и перенос событий',
    )
    expect(potok?.type).toBe('ключевой проект')

    expect(markdown).toContain('# Вадим Латыпов')
    expect(markdown).toContain('## Опыт работы')
    expect(markdown).toContain('## Проекты')
    expect(markdown).toContain('## Стек')
    expect(markdown).toContain('## Пет-проект')
    expect(markdown).toContain('2026-03 — 2026-11')
    expect(markdown).toContain('2019-07 — 2026-02')
    expect(markdown).not.toContain('03.26')
    expect(markdown).not.toContain('// опыт')
    for (const fact of [
      '68%',
      'около 9000 человек',
      'КриптоПро',
      'GridFolio',
      'swagger-typescript-api',
      'Пилотное мобильное приложение',
      'pinia-plugin-persistedstate',
      'Мониторинг криминогенной обстановки — мобильное приложение',
    ]) {
      expect(markdown).toContain(fact)
    }

    expect(resumeJsonLd().subjectOf.map((doc) => doc.url)).toEqual([
      '/cv/resume.md',
      '/cv/resume.json',
    ])
  })
})
