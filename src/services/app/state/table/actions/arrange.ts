import { action } from '@comwit/state'
import { table } from '../model'
import type { Offset, TableActions } from '../types'

export const arrangeActions = action<TableActions>(({ state }) => {
  class ArrangeActions {
    private model = state(table)

    arrange(gathered: boolean) {
      this.model.gathered = gathered
    }

    move(key: string, offset: Offset) {
      this.model.moves = { ...this.model.moves, [key]: offset }
    }

    raise(key: string) {
      this.model.stack = [...this.model.stack.filter((one) => one !== key), key]
    }

    reset() {
      this.model.moves = {}
      this.model.stack = []
    }
  }
  return new ArrangeActions()
})
