'use server'

import type { SiteContent } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { siteRepository } from '@/server/repository'

async function _find(): Promise<SiteContent | null> {
  await requireAdmin()
  return siteRepository.find()
}

export const find = createAction(_find)
