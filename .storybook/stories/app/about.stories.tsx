import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/about'

const meta = {
  id: 'app-about',
  title: '사용자/소개',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/about' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
