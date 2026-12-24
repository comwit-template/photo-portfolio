import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/site'

const meta = {
  id: 'admin-site',
  title: '어드민/정보와 화면',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.site } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
