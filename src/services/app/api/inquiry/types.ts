import type { InquiryInput, UploadType } from '@/lib/site'

export interface InquiryAPI {
  /** 문의를 먼저 저장하고 사진을 올릴 주소를 돌려준다. 사진이 실패해도 문의는 남는다. */
  create: (input: InquiryInput, photoTypes: UploadType[]) => Promise<CreatedInquiry>
  /** 올린 사진을 문의에 붙인다. */
  attachPhotos: (id: string, photos: UploadedPhoto[]) => Promise<void>
}

export type PhotoTicket = {
  key: string
  url: string
  method: string
  headers: Record<string, string>
}
export type CreatedInquiry = { id: string; tickets: PhotoTicket[] }
export type UploadedPhoto = { key: string; width: number; height: number }
