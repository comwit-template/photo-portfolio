import { fn } from 'storybook/test'
import { sampleSiteApi } from '../../../src/lib/sample-site'
import type { AdminSiteAPI } from '../../../src/services/admin/api/site'

export const site = {
  find: fn<AdminSiteAPI['find']>(sampleSiteApi.find),
  save: fn<AdminSiteAPI['save']>(async () => {}),
} satisfies AdminSiteAPI
