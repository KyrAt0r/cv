import type { OxfmtConfig } from 'vite-plus/fmt'

export default {
  semi: false,
  singleQuote: true,
  ignorePatterns: ['public/resume.json', 'public/resume.md'],
} satisfies OxfmtConfig
