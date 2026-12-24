import type { SiteContent } from '@/lib/site'

export interface AdminSiteAPI {
  find: () => Promise<SiteContent | null>
  save: (content: SiteContent) => Promise<void>
}
