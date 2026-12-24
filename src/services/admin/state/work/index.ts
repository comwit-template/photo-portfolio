'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { work } from './model'
import type { WorkActions, WorkState } from './types'

export const useAdminWork = create<WorkState, WorkActions>(work, { actions: [manageActions] })
