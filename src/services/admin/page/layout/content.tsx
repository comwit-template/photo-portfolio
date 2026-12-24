'use client'

import { ImageIcon, MessageSquareIcon, HouseIcon, UserRoundCogIcon } from '@comwit/ui/icons'

import { BrandMark } from '@/lib/components/brand-mark'
import { adminRoutes } from '@/lib/admin-routes'
import { useAdminUser } from '@/services/admin/state/user'
import { AdminShell, type AdminNavGroup } from '@/services/admin/_components'

const navGroups: AdminNavGroup[] = [
  {
    label: '홈페이지',
    items: [
      { label: '문의', href: adminRoutes.dashboard, icon: MessageSquareIcon },
      { label: '시리즈', href: adminRoutes.works, icon: ImageIcon },
      { label: '정보와 화면', href: adminRoutes.site, icon: HouseIcon },
    ],
  },
  {
    label: '설정',
    items: [{ label: '내 계정', href: adminRoutes.account, icon: UserRoundCogIcon }],
  },
]

const adminBrand = (
  <span className="flex items-center gap-2 text-title-md leading-none font-bold text-foreground">
    <BrandMark className="h-4" />
    홈페이지 관리
  </span>
)

/** Keep user subscriptions and UI in children of the hydration adapter. */
export function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = useAdminUser((state) => ({
    me: state.me.data,
    actions: state.actions,
  }))

  async function handleSignOut() {
    await adminUser.actions.signOut()
  }

  if (!adminUser.me) return null

  return (
    <AdminShell
      brand={adminBrand}
      navGroups={navGroups}
      homeHref={adminRoutes.dashboard}
      onSignOut={handleSignOut}
    >
      {children}
    </AdminShell>
  )
}
