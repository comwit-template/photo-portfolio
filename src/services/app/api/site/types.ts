import type { SiteContent } from '@/lib/site'

export interface SiteAPI {
  /** 정보와 화면 문구. 아직 옮기지 않았으면 null. */
  find: () => Promise<SiteContent | null>
}
