import { fn } from 'storybook/test'
import { sampleWork } from '../../../src/lib/sample-site'
import type { AdminWorkAPI } from '../../../src/services/admin/api/work'

export const work = {
  findAll: fn<AdminWorkAPI['findAll']>(sampleWork.findAll),
  find: fn<AdminWorkAPI['find']>(sampleWork.find),
  save: fn<AdminWorkAPI['save']>(async (id) => id ?? 'new-work'),
  move: fn<AdminWorkAPI['move']>(async () => {}),
  remove: fn<AdminWorkAPI['remove']>(async () => {}),
} satisfies AdminWorkAPI
