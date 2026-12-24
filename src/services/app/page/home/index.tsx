'use client'

import { Suspense } from 'react'
import { firstWorks } from '@/lib/site'
import { useWork } from '@/services/app/state/work'
import { Desk } from './desk'

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  )
}

function Home() {
  const work = useWork((state) => ({ list: state.list.suspend(firstWorks) }))
  return <Desk works={work.list.data.items} />
}
