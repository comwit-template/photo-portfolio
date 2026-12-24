import { fn } from 'storybook/test'
import { sampleSiteApi } from '../../../src/lib/sample-site'
import type { SiteAPI } from '../../../src/services/app/api/site'

export const site = { find: fn<SiteAPI['find']>(sampleSiteApi.find) } satisfies SiteAPI
