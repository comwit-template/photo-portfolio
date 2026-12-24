'use client'

export * from './types'

import { create } from '@comwit/state'
import { pageActions } from './actions/page'
import { work } from './model'
import type { WorkActions, WorkState } from './types'

export const useWork = create<WorkState, WorkActions>(work, { actions: [pageActions] })
