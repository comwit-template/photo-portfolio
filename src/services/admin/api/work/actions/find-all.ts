'use server'

import type { WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { workRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentWork } from '@/server/site'

async function _findAll(pageable: PageRequest): Promise<Pageable<WorkView>> {
  await requireAdmin()
  const found = await workRepository.findAll({ publishedOnly: false }, pageable)
  return { ...found, items: found.items.map(presentWork) }
}

export const findAll = createAction(_findAll)
