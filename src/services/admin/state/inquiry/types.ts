import type { Query } from '@comwit/state'
import type { InquiryStatus } from '@/lib/site'
import type { InquiryItem, InquiryList } from '@/services/admin/api/inquiry'

export type { InquiryItem } from '@/services/admin/api/inquiry'

export type InquiryArgs = { status: InquiryStatus | null; page: number }
export type InquiryState = {
  list: Query<InquiryList, InquiryArgs>
  status: InquiryStatus | null
  page: number
  /** 옆에 펼쳐 보는 문의. */
  opened: InquiryItem | null
  isSaving: boolean
}
export type InquiryActions = {
  filter(status: InquiryStatus | null): void
  setPage(page: number): void
  open(inquiry: InquiryItem | null): void
  setStatus(id: string, status: InquiryStatus): Promise<void>
  remove(id: string): Promise<void>
}
