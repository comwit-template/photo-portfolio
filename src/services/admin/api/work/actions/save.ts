'use server'

import { workSchema, type WorkInput } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { workRepository } from '@/server/repository'

async function _save(id: string | null, input: WorkInput): Promise<string> {
  await requireAdmin()
  const parsed = workSchema.safeParse(input)
  if (!parsed.success) throw new ActionError(parsed.error.issues[0].message)
  if (id === null) return workRepository.create(parsed.data)
  await workRepository.update(id, parsed.data)
  return id
}

export const save = createAction(_save)
