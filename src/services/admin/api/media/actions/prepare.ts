'use server'

import { uploadType, type UploadType } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { createPresignedUploadUrl } from '@/server/storage'
import type { MediaTicket } from '../types'

async function _prepare(type: UploadType): Promise<MediaTicket> {
  await requireAdmin()
  const parsed = uploadType.safeParse(type)
  if (!parsed.success) throw new ActionError('JPG나 PNG 사진을 골라 주세요.')
  const { url, method, headers, publicUrl } = await createPresignedUploadUrl(
    parsed.data === 'image/webp' ? 'photo.webp' : 'photo.jpg',
    parsed.data,
    'site',
  )
  if (!publicUrl) throw new ActionError('공개 저장소를 연결해야 사진을 올릴 수 있어요.')
  return { url, method, headers, publicUrl }
}

export const prepare = createAction(_prepare)
