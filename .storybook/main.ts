import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/nextjs-vite'
import remarkGfm from 'remark-gfm'
import { apiMocks } from './api-mocks.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
// public/ may not exist yet in a fresh project; Storybook refuses a missing static dir.
const publicDir = fileURLToPath(new URL('../public', import.meta.url))

const config: StorybookConfig = {
  stories: ['./stories/**/*.mdx', './stories/**/*.stories.tsx'],
  addons: [{
    name: '@storybook/addon-docs',
    options: {
      mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
    },
  }],
  framework: {
    name: '@storybook/nextjs-vite',
    options: { nextConfigPath: fileURLToPath(new URL('./next.config.ts', import.meta.url)) },
  },
  staticDirs: existsSync(publicDir) ? ['../public'] : [],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    const { mergeConfig } = await import('vite')
    return mergeConfig(config, {
      // 스토리는 언제나 API mock 을 거친다. 견본 안내 화면은 실제 앱에서 확인한다.
      define: { 'process.env.NEXT_PUBLIC_SITE_MODE': JSON.stringify('live') },
      resolve: {
        alias: [
          { find: '@', replacement: fileURLToPath(new URL('../src', import.meta.url)) },
        ],
      },
      plugins: [apiMocks(root)],
    })
  },
}

export default config
