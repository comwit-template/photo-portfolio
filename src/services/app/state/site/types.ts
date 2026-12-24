import type { Query } from '@comwit/state'
import type { SiteContent } from '@/lib/site'

export type SiteState = { content: Query<SiteContent | null> }
export type SiteActions = { refresh(): Promise<void> }
