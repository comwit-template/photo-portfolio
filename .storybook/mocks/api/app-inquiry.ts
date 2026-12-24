import { fn } from 'storybook/test'
import type { InquiryAPI } from '../../../src/services/app/api/inquiry'

export const inquiry = {
  create: fn<InquiryAPI['create']>(async () => ({ id: 'story', tickets: [] })),
  attachPhotos: fn<InquiryAPI['attachPhotos']>(async () => {}),
} satisfies InquiryAPI
