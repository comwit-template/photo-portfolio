'use client'

import { useParams } from 'next/navigation'
import { adminRoutes } from '@/lib/admin-routes'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'
import { WorkForm } from './work-form'

/** /works/new 는 빈 양식, /works/{id} 는 저장된 시리즈를 채운 양식. */
export default function WorkEdit() {
  const { id } = useParams<{ id?: string }>()
  return (
    <AdminPage width="4xl">
      <AdminPageHeader
        title={id ? '시리즈 고치기' : '시리즈 등록'}
        backHref={adminRoutes.works}
        backLabel="시리즈"
      />
      {id ? <SavedWork id={id} /> : <WorkForm work={null} />}
    </AdminPage>
  )
}

function SavedWork({ id }: { id: string }) {
  const work = useAdminWork((state) => ({ detail: state.detail.load(id) }))
  if (work.detail.isLoading) return <Skeleton className="h-[640px] w-full rounded-card" />
  if (!work.detail.data) return <EmptyState title="없는 시리즈예요" />
  return <WorkForm key={id} work={work.detail.data} />
}
