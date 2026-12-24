'use server'

import { siteContentSchema, type SiteContent } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { siteRepository } from '@/server/repository'

async function _save(content: SiteContent): Promise<void> {
  await requireAdmin()
  const parsed = siteContentSchema.safeParse(content)
  if (!parsed.success) throw new ActionError(parsed.error.issues[0].message)
  await siteRepository.save(parsed.data)
}

export const save = createAction(_save)
