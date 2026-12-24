import { redirect } from 'next/navigation'
import { adminRoutes } from '@/lib/admin-routes'
import { getAdminServerSession } from '@/server/auth/admin'
import { adminUser } from '@/services/admin/api/user'
import { AdminLayoutClient } from './client'

/** Only the protected (dashboard) route group renders this session boundary. */
export async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminServerSession()
  if (!session?.user || session.user.role !== 'admin' || session.user.banned)
    redirect(adminRoutes.login)
  const initialUser = await adminUser.getMe()
  if (!initialUser) redirect(adminRoutes.login)
  return (
    <AdminLayoutClient initialUser={initialUser}>{children}</AdminLayoutClient>
  )
}
