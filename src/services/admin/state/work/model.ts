import { keepPreviousData, model, query } from '@comwit/state'
import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'
import { work as api } from '@/services/admin/api/work'
import type { WorkState } from './types'

export const work = model<WorkState>({
  list: query<Pageable<WorkView>, PageRequest>({
    initialData: { items: [], total: 0, page: 1, limit: 20, totalPages: 0 },
    queryFn: (pageable) => api.findAll(pageable),
    placeholderData: keepPreviousData,
  }),
  detail: query<WorkView | null, string>({
    initialData: null,
    queryFn: (id) => api.find(id),
  }),
  page: 1,
  isSaving: false,
})
