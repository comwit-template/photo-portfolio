import { Suspense } from 'react'
import type { Metadata } from 'next'
import { connection } from 'next/server'
import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import SeriesDetail from '@/services/app/page/series-detail'
import { workApi } from '@/services/app/state/source'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const work = await workApi.find(id)
  if (!work) return { title: siteCopy.label.series, robots: { index: false, follow: false } }
  return buildMetadata({
    title: work.title,
    description: work.summary,
    path: `/series/${id}`,
    ogImage: work.photos[0].image,
  })
}

// 본문은 정적이다. id 는 화면이 직접 읽고, 목록에서 넘어오면 기다리지 않고 그린다.
export default function Page() {
  return (
    <>
      <Suspense fallback={null}>
        <SeriesDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  )
}

async function Connection() {
  await connection()
  return null
}
