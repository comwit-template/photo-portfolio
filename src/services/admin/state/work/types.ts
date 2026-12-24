import type { Query } from '@comwit/state'
import type { WorkInput, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export type WorkState = {
  list: Query<Pageable<WorkView>, PageRequest>
  detail: Query<WorkView | null, string>
  page: number
  isSaving: boolean
}
export type WorkActions = {
  setPage(page: number): void
  /** 저장하면 목록으로 돌아간다. id 가 null 이면 새로 등록한다. */
  save(id: string | null, input: WorkInput): Promise<void>
  /** 홈과 목록에서 보이는 순서를 바꾼다. */
  move(id: string, to: 'up' | 'down'): Promise<void>
  remove(id: string): Promise<void>
}
