import type { Query } from '@comwit/state'
import type { SiteContent } from '@/lib/site'

export type SiteState = { content: Query<SiteContent | null>; isSaving: boolean }
export type SiteActions = { save(content: SiteContent): Promise<void> }
