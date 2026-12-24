import { model, query } from '@comwit/state'
import type { SiteContent } from '@/lib/site'
import { siteApi } from '../source'
import type { SiteState } from './types'

export const site = model<SiteState>({
  content: query<SiteContent | null>({
    initialData: null,
    queryFn: () => siteApi.find(),
  }),
})
