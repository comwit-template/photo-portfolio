import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { siteCopy } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/home'
import { scatteredPhotos } from '../../../src/services/app/page/home/photos'

const { works } = sampleData
const [first] = scatteredPhotos(works)
const firstName = `${first.work.title}, ${first.label}`
const { table } = siteCopy
const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본 배치' }
export const Moved: Story = {
  name: '사진 옮기기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const scatter = await canvas.findByRole('button', { name: table.scatter })
    if (scatter.getAttribute('aria-pressed') === 'false') await userEvent.click(scatter)
    const print = await canvas.findByRole('button', { name: firstName })
    await waitFor(() => expect(print).toBeVisible())
    const box = print.getBoundingClientRect()
    const from = { clientX: box.x + 20, clientY: box.y + 20, pointerId: 1, isPrimary: true, button: 0, pointerType: 'mouse' }
    print.setPointerCapture = () => {}
    fireEvent.pointerDown(print, from)
    fireEvent.pointerMove(print, { ...from, clientX: from.clientX + 60, clientY: from.clientY + 40 })
    fireEvent.pointerUp(print, { ...from, clientX: from.clientX + 60, clientY: from.clientY + 40 })
    const reset = await canvas.findByRole('button', { name: table.reset })
    await userEvent.click(reset)
    await expect(canvas.queryByRole('button', { name: table.reset })).toBeNull()
  },
}
export const Gathered: Story = {
  name: table.gather,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [last] = works.slice(-1)
    const gather = await canvas.findByText(table.gather)
    if (gather.getAttribute('aria-pressed') === 'false') await userEvent.click(gather)
    await expect(
      await canvas.findByRole('link', { name: new RegExp(last.title) }),
    ).toBeVisible()
  },
}
export const Opened: Story = {
  name: '크게 보기',
  parameters: { nextjs: { navigation: { pathname: '/', query: { photo: first.key } } } },
  play: async () => {
    await expect(await within(document.body).findByRole('dialog', { name: firstName })).toBeVisible()
  },
}
