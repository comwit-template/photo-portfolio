import { resolveActions } from '@/lib/utils'

export * from './types'

import { prepare } from './actions/prepare'

export const media = resolveActions({ prepare })
