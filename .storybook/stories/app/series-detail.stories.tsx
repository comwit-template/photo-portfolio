import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/series-detail'

const [{ id }] = sampleData.works
const meta = {
  id: 'app-series-detail',
  title: '사용자/시리즈 상세',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: `/series/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  name: '기본',
  play: async ({ canvasElement }) => {
    const link = await within(canvasElement).findByRole('link', { name: '이 시리즈로 촬영 문의' })
    await expect(link).toHaveAttribute('href', `/contact?work=${id}`)
  },
}
