export interface ExperienceItem {
  company: string
  brand: 'softmall' | 'parma'
  url: string
  position: string
  date: string
  startDate: string
  endDate: string
  description: string
  tags: readonly string[]
}

export const experience: readonly ExperienceItem[] = [
  {
    company: 'SoftMall',
    brand: 'softmall',
    url: 'https://softmall.ru/',
    position: 'Frontend-разработчик',
    date: '03.26 — 11.26',
    startDate: '2026-03',
    endDate: '2026-11',
    description:
      'Разрабатываю Vue-приложения и архитектуру по Feature-Sliced Design: от каркаса проекта и слоя данных до продуктовых фич и CI/CD. Настраивал self-hosted GitLab, проверки качества и Secret Detection, оптимизировал production-сборки и закрывал уязвимости.',
    tags: ['Vue 3', 'TypeScript', 'FSD', 'Pinia', 'Vite', 'GitLab CI/CD'],
  },
  {
    company: 'PARMA Technologies Group',
    brand: 'parma',
    url: 'https://parma.team/',
    position: 'Frontend-разработчик',
    date: '07.19 — 02.26',
    startDate: '2019-07',
    endDate: '2026-02',
    description:
      'Проектировал фронтенд enterprise-систем на React и Angular: архитектура на FSD и Effector, миграция с Angular 12 и JavaScript на React 18 и TypeScript, модули авторизации, UI-kit, CI/CD и интеграции с SharePoint и GraphQL. Декомпозировал задачи, вёл code review, консультировал коллег, участвовал во внутренних митапах и работал с аналитиками, тестировщиками, бэкендом, дизайнерами и заказчиком.',
    tags: ['React', 'Angular', 'TypeScript', 'Effector', 'FSD', 'GraphQL'],
  },
]
