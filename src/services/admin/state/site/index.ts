'use client'

export * from './types'

import { create } from '@comwit/state'
import { saveActions } from './actions/save'
import { site } from './model'
import type { SiteActions, SiteState } from './types'

export const useAdminSite = create<SiteState, SiteActions>(site, { actions: [saveActions] })
