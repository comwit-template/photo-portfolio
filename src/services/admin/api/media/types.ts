import type { UploadType } from '@/lib/site'

export interface AdminMediaAPI {
  /** 사진 한 장을 올릴 주소와, 올린 뒤에 저장할 공개 주소. */
  prepare: (type: UploadType) => Promise<MediaTicket>
}

export type MediaTicket = {
  url: string
  method: string
  headers: Record<string, string>
  publicUrl: string
}
