'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { workRepository } from '@/server/repository'

async function _move(id: string, to: 'up' | 'down'): Promise<void> {
  await requireAdmin()
  await workRepository.move(id, to === 'up' ? 'up' : 'down')
}

export const move = createAction(_move)
