'use server'

import type { WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { workRepository } from '@/server/repository'
import { presentWork } from '@/server/site'

async function _find(id: string): Promise<WorkView | null> {
  await requireAdmin()
  const work = await workRepository.findById(id)
  return work && presentWork(work)
}

export const find = createAction(_find)
