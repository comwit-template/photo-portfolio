import { model, query } from '@comwit/state'
import type { SiteContent } from '@/lib/site'
import { site as api } from '@/services/admin/api/site'
import type { SiteState } from './types'

export const site = model<SiteState>({
  content: query<SiteContent | null>({ initialData: null, queryFn: () => api.find() }),
  isSaving: false,
})
