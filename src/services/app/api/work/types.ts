import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 시리즈를 관리자가 정한 순서로. */
  findAll: (query: PageRequest) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 시리즈가면 null. */
  find: (id: string) => Promise<WorkView | null>
}
