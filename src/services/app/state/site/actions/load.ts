import { action } from '@comwit/state'
import { site } from '../model'
import type { SiteActions } from '../types'

export const loadActions = action<SiteActions>(({ state }) => {
  class LoadActions {
    private model = state(site)
    async refresh() {
      await this.model.content.refetch()
    }
  }
  return new LoadActions()
})
