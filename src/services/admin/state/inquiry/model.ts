import { keepPreviousData, model, query } from '@comwit/state'
import { inquiry as api, type InquiryList } from '@/services/admin/api/inquiry'
import type { InquiryArgs, InquiryState } from './types'

const LIMIT = 20

export const inquiry = model<InquiryState>({
  list: query<InquiryList, InquiryArgs>({
    initialData: {
      items: [],
      total: 0,
      page: 1,
      limit: LIMIT,
      totalPages: 0,
      counts: { new: 0, talking: 0, done: 0 },
    },
    queryFn: ({ status, page }) => api.findAll({ status }, { page, limit: LIMIT }),
    placeholderData: keepPreviousData,
  }),
  status: null,
  page: 1,
  opened: null,
  isSaving: false,
})
