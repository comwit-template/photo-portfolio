'use server'

import { z } from 'zod'
import { WORKS_PER_PAGE, type WorkView } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { workRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentWork } from '@/server/site'

const query = z.object({
  page: z.number().int().min(1).max(10000),
  limit: z.number().int().min(1).max(WORKS_PER_PAGE),
})

async function _findAll(input: PageRequest): Promise<Pageable<WorkView>> {
  const parsed = query.safeParse(input)
  if (!parsed.success) throw new ActionError('시리즈를 찾지 못했어요.')
  const found = await workRepository.findAll({ publishedOnly: true }, parsed.data)
  return { ...found, items: found.items.map(presentWork) }
}

export const findAll = createAction(_findAll)
