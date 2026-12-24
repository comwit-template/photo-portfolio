import { fn } from 'storybook/test'
import type { AdminMediaAPI } from '../../../src/services/admin/api/media'

export const media = {
  prepare: fn<AdminMediaAPI['prepare']>(async () => {
    throw new Error('스토리북에서는 사진을 올리지 않아요.')
  }),
} satisfies AdminMediaAPI
