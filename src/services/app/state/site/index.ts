'use client'

export * from './types'

import { create } from '@comwit/state'
import { loadActions } from './actions/load'
import { site } from './model'
import type { SiteActions, SiteState } from './types'

export const useSite = create<SiteState, SiteActions>(site, { actions: [loadActions] })
