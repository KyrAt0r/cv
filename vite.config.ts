import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { createJiti } from 'jiti'
import { defineConfig, lazyPlugins } from 'vite-plus'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import type { Plugin } from 'vite-plus'

import fmtConfig from './fmt.config'
import lintConfig from './lint.config'

const root = dirname(fileURLToPath(import.meta.url))

interface ResumeModule {
  resumeJson: () => unknown
  resumeMarkdown: () => string
  resumeJsonLd: () => unknown
}

function resumePlugin(): Plugin {
  let resumeModule: ResumeModule | undefined

  async function loadResume(force = false) {
    if (resumeModule && !force) return resumeModule
    const jiti = createJiti(import.meta.url, { moduleCache: false, fsCache: false })
    resumeModule = await jiti.import<ResumeModule>('./src/app/resume-document.ts')
    return resumeModule
  }

  async function writeResume() {
    const mod = await loadResume(true)
    writeFileSync(
      join(root, 'public/resume.json'),
      `${JSON.stringify(mod.resumeJson(), null, 2)}\n`,
    )
    writeFileSync(join(root, 'public/resume.md'), mod.resumeMarkdown())
  }

  return {
    name: 'resume-files',
    buildStart: writeResume,
    configureServer: writeResume,
    async handleHotUpdate(context) {
      const file = context.file
      if (
        !file.endsWith('content.ts') &&
        !file.endsWith('profile.ts') &&
        !file.endsWith('resume-document.ts')
      ) {
        return
      }
      await writeResume()
    },
    transformIndexHtml: {
      order: 'pre',
      async handler() {
        const mod = await loadResume()
        return [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(mod.resumeJsonLd()).replaceAll('<', '\\u003c'),
            injectTo: 'head' as const,
          },
        ]
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/cv/',
  staged: {
    '*': 'vp check --fix',
  },
  fmt: fmtConfig,
  lint: {
    ...lintConfig,
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
    ],
  },
  plugins: lazyPlugins(() => [resumePlugin(), vue(), vueDevTools({ launchEditor: 'zed' })]),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
