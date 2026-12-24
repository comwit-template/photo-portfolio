import { model } from '@comwit/state'
import type { InquiryState } from './types'

export const inquiry = model<InquiryState>({ sent: null, isSending: false, error: null })
