import { fn } from 'storybook/test'
import { sampleWork } from '../../../src/lib/sample-site'
import type { WorkAPI } from '../../../src/services/app/api/work'

export const work = {
  find: fn<WorkAPI['find']>(sampleWork.find),
  findAll: fn<WorkAPI['findAll']>(sampleWork.findAll),
} satisfies WorkAPI
