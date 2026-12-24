import { action } from '@comwit/state'
import { work } from '../model'
import type { WorkActions } from '../types'

export const pageActions = action<WorkActions>(({ state }) => {
  class PageActions {
    private model = state(work)
    setPage(page: number) {
      this.model.page = page
    }
  }
  return new PageActions()
})
