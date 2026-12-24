import type { InquiryAPI } from '@/services/app/api/inquiry'
import type { SiteAPI } from '@/services/app/api/site'
import type { WorkAPI } from '@/services/app/api/work'
import { content, works } from './content'

/** 테스트, 스토리, `pnpm seed:site` 가 함께 쓰는 견본 내용. */
export const sampleData = { content, works }

export const sampleSiteApi: SiteAPI = {
  find: async () => structuredClone(content),
}

export const sampleWork: WorkAPI = {
  find: async (id) => structuredClone(sampleData.works.find((work) => work.id === id) ?? null),
  findAll: async ({ page, limit }) => ({
    items: structuredClone(sampleData.works.slice((page - 1) * limit, page * limit)),
    total: sampleData.works.length,
    page,
    limit,
    totalPages: Math.ceil(sampleData.works.length / limit),
  }),
}

/** 견본 문의는 이 브라우저에만 남기고 아무 데도 보내지 않는다. 사진은 올리지 않는다. */
export const SAMPLE_INQUIRY_KEY = 'site:sample-inquiry'
export const sampleInquiry: InquiryAPI = {
  async create(input) {
    try {
      localStorage.setItem(SAMPLE_INQUIRY_KEY, JSON.stringify(input))
    } catch {
      // 저장을 막은 브라우저나 미리보기 창에서도 접수 화면까지는 볼 수 있어야 한다.
    }
    return { id: 'sample', tickets: [] }
  },
  attachPhotos: async () => {},
}
