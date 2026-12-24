import type { Query } from '@comwit/state'
import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export type WorkState = {
  list: Query<Pageable<WorkView>, PageRequest>
  detail: Query<WorkView | null, string, WorkView>
  page: number
}
export type WorkActions = {
  setPage(page: number): void
}
