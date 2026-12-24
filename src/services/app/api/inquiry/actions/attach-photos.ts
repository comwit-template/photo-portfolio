'use server'

import { z } from 'zod'
import { PHOTO_LIMIT } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { inquiryRepository } from '@/server/repository'
import { inquiryPhotoPath } from '@/server/site'
import { publicObjectUrl } from '@/server/storage'
import type { UploadedPhoto } from '../types'

const photos = z
  .array(
    z.object({
      key: z.string().max(200),
      width: z.number().int().positive().max(10000),
      height: z.number().int().positive().max(10000),
    }),
  )
  .min(1)
  .max(PHOTO_LIMIT)
const UPLOAD_WINDOW = 30 * 60 * 1000

async function _attachPhotos(id: string, input: UploadedPhoto[]): Promise<void> {
  const parsed = photos.safeParse(input)
  const inquiry = z.uuid().safeParse(id).success ? await inquiryRepository.findById(id) : null
  // 방금 만든 문의에, 그 문의용으로 발급한 주소의 사진만 한 번 붙인다.
  if (
    !parsed.success ||
    !inquiry ||
    inquiry.photos.length > 0 ||
    Date.now() - inquiry.createdAt.getTime() > UPLOAD_WINDOW ||
    parsed.data.some(({ key }) => !key.startsWith(inquiryPhotoPath(id) + '/'))
  )
    throw new ActionError('사진을 붙이지 못했어요.')
  await inquiryRepository.setPhotos(
    id,
    parsed.data.map(({ key, width, height }) => ({ url: publicObjectUrl(key), width, height })),
  )
}

export const attachPhotos = createAction(_attachPhotos)
