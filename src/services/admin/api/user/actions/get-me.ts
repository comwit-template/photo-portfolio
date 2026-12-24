'use server'

import { createAction } from '@/lib/utils'
import { getAdminServerSession } from '@/server/auth/admin'
import type { User } from '@/services/admin/state/user'

async function _getMe(): Promise<User | null> {
  const session = await getAdminServerSession()
  // 관리자 화면과 API 검사와 같은 기준이다. 계정이 있다는 것만으로는 관리자가 아니다.
  if (!session?.user || session.user.role !== 'admin' || session.user.banned) return null
  const { id, email, name, image, emailVerified, createdAt, updatedAt } = session.user
  return { id, email, name: name ?? '', image: image ?? null, emailVerified, createdAt, updatedAt }
}

export const getMe = createAction(_getMe)
