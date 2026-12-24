import { model } from '@comwit/state'
import type { TableState } from './types'

export const table = model<TableState>({ gathered: false, moves: {}, stack: [] })
