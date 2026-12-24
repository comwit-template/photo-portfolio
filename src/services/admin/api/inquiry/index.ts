import { resolveActions } from '@/lib/utils'

export * from './types'

import { findAll } from './actions/find-all'
import { remove } from './actions/remove'
import { setStatus } from './actions/set-status'

export const inquiry = resolveActions({ findAll, remove, setStatus })
