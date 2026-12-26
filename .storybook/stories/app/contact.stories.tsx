import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { siteCopy } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/contact'
import { inquiry } from '../../mocks/api/app-inquiry'

const [first] = sampleData.works
const meta = {
  id: 'app-contact',
  title: '사용자/촬영 문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/contact' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const FromWork: Story = {
  name: '시리즈를 보고 왔을 때',
  parameters: { nextjs: { navigation: { pathname: '/contact', query: { work: first.id } } } },
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByText(first.title)).toBeVisible()
  },
}
export const Missing: Story = {
  name: '빈칸이 있을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: siteCopy.form.submit }))
    await expect(await canvas.findByText('촬영 분야를 선택해 주세요.')).toBeVisible()
    await expect(inquiry.create).not.toHaveBeenCalled()
  },
}
