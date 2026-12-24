'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { inquiryRepository } from '@/server/repository'
import { inquiryPhotoPath } from '@/server/site'
import { deleteObject } from '@/server/storage'

async function _remove(id: string): Promise<void> {
  await requireAdmin()
  const inquiry = await inquiryRepository.findById(id)
  if (!inquiry) return
  // 사진을 먼저 지운다. 사진이 남은 채 행만 사라지면 다시 찾을 수 없다.
  await Promise.all(
    inquiry.photos.map(({ url }) =>
      deleteObject(`${inquiryPhotoPath(id)}/${url.split('/').at(-1)}`),
    ),
  )
  await inquiryRepository.remove(id)
}

export const remove = createAction(_remove)
