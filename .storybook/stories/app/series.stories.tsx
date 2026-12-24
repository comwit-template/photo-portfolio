import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/series'
import { work } from '../../mocks/api/app-work'

const meta = {
  id: 'app-series',
  title: '사용자/시리즈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/series' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Empty: Story = {
  name: '시리즈 없음',
  beforeEach: () => {
    work.findAll.mockResolvedValueOnce({ items: [], total: 0, page: 1, limit: 24, totalPages: 0 })
  },
}
