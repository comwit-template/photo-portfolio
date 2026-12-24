import type { WorkInput, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminWorkAPI {
  /** 숨긴 시리즈까지 모두. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  find: (id: string) => Promise<WorkView | null>
  /** id 가 null 이면 새로 등록한다. */
  save: (id: string | null, input: WorkInput) => Promise<string>
  /** 바로 앞이나 뒤의 시리즈와 자리를 바꾼다. */
  move: (id: string, to: 'up' | 'down') => Promise<void>
  remove: (id: string) => Promise<void>
}
