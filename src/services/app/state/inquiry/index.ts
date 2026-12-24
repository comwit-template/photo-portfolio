'use client'

export * from './types'

import { create } from '@comwit/state'
import { sendActions } from './actions/send'
import { inquiry } from './model'
import type { InquiryActions, InquiryState } from './types'

export const useInquiry = create<InquiryState, InquiryActions>(inquiry, { actions: [sendActions] })
