'use client'

export * from './types'

import { create } from '@comwit/state'
import { arrangeActions } from './actions/arrange'
import { table } from './model'
import type { TableActions, TableState } from './types'

/** 책상 위 사진의 자리. 다른 화면을 보고 돌아와도 놓아둔 그대로다. */
export const useTable = create<TableState, TableActions>(table, { actions: [arrangeActions] })
