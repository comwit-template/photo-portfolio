'use server'

import type { SiteContent } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { siteRepository } from '@/server/repository'

async function _find(): Promise<SiteContent | null> {
  return siteRepository.find()
}

export const find = createAction(_find)
