'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { inquiry } from './model'
import type { InquiryActions, InquiryState } from './types'

export const useAdminInquiry = create<InquiryState, InquiryActions>(inquiry, {
  actions: [manageActions],
})
