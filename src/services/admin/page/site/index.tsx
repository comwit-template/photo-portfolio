'use client'

import { EmptyState } from '@/lib/components/ui/empty-state'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { AdminPage } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { SiteForm } from './site-form'

export default function Site() {
  const site = useAdminSite((state) => ({ content: state.content.load() }))
  return (
    <AdminPage width="4xl">
      {site.content.isLoading ? (
        <Skeleton className="h-[720px] w-full rounded-card" />
      ) : site.content.data ? (
        <SiteForm content={site.content.data} />
      ) : (
        <EmptyState
          title="정보를 불러오지 못했어요"
          description="견본을 아직 옮기지 않았다면 AI에게 “견본을 관리자로 옮겨 줘”라고 말해 주세요."
        />
      )}
    </AdminPage>
  )
}
