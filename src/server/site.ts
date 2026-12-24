import 'server-only'
import type { WorkView } from '@/lib/site'
import type { Work } from '@/server/repository'

/** DB 행에서 화면에 필요한 것만 고른다. 고객 화면과 관리자가 함께 쓴다. */
export const presentWork = ({
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  deletedAt: _deletedAt,
  position: _position,
  ...work
}: Work): WorkView => work

/** 문의 사진은 문의마다 다른 폴더에 둔다. */
export const inquiryPhotoPath = (id: string) => `inquiries/${id}`
