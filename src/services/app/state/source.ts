import { sampleInquiry, sampleSiteApi, sampleWork } from '@/lib/sample-site'
import { sampleSite } from '@/lib/site-mode'
import { inquiry } from '@/services/app/api/inquiry'
import { site } from '@/services/app/api/site'
import { work } from '@/services/app/api/work'

/**
 * 견본과 실제가 갈리는 유일한 곳. 상태 모델, 메타데이터, 사이트맵이 모두 여기서 가져온다.
 * `api/*\/index.ts` 는 빌드가 통째로 바꿔 쓰므로 그쪽에 조건을 넣지 않는다.
 */
export const siteApi = sampleSite ? sampleSiteApi : site
export const workApi = sampleSite ? sampleWork : work
export const inquiryApi = sampleSite ? sampleInquiry : inquiry
