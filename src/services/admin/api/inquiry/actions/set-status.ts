'use server'

import { inquiryStatuses, type InquiryStatus } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { inquiryRepository } from '@/server/repository'

async function _setStatus(id: string, status: InquiryStatus): Promise<void> {
  await requireAdmin()
  if (!Object.hasOwn(inquiryStatuses, status)) throw new ActionError('고를 수 없는 상태예요.')
  await inquiryRepository.setStatus(id, status)
}

export const setStatus = createAction(_setStatus)
