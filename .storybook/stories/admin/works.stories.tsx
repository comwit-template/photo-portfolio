import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/works'

const meta = {
  id: 'admin-works',
  title: '어드민/시리즈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.works } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
