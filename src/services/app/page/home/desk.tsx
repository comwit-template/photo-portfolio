'use client'

import { useLayoutEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type WorkView } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useTable } from '@/services/app/state/table'
import { appear, fly } from './flight'
import { Gathered } from './gathered'
import styles from './home.module.css'
import { gatheredPhotos, scatteredPhotos } from './photos'
import { Scattered } from './scattered'
import { Viewer } from './viewer'

const { table: words } = siteCopy

/** 그늘진 책상. 사진을 흩어 놓거나 시리즈별로 모은다. */
export function Desk({ works }: { works: WorkView[] }) {
  const { company, hero } = useContent()
  const table = useTable((state) => ({ gathered: state.gathered, actions: state.actions }))
  const gathered = table.gathered ?? false
  // 첫 방문에만 화면 폭을 따르고, 이후에는 방문자가 고른 배치를 유지한다.
  useLayoutEffect(() => {
    if (table.gathered === null) table.actions.arrange(window.matchMedia('(max-width: 800px)').matches)
  }, [table.gathered, table.actions])
  const root = useRef<HTMLDivElement>(null)
  /** 바꾸기 직전에 사진이 있던 자리. */
  const before = useRef<Map<string, DOMRect> | null>(null)
  const prints = () => [...(root.current?.querySelectorAll<HTMLElement>('[data-print]') ?? [])]

  const scattered = scatteredPhotos(works)
  const groups = gatheredPhotos(works)
  const all = groups.flat()
  const wanted = useSearchParams().get('photo')
  const list = gathered || !scattered.some(({ key }) => key === wanted) ? all : scattered
  const opened = all.find(({ key }) => key === wanted) ?? null

  function arrange(next: boolean) {
    if (next === gathered) return
    before.current = new Map(
      prints().map((print) => [print.dataset.print!, print.getBoundingClientRect()]),
    )
    table.actions.arrange(next)
  }

  useLayoutEffect(() => {
    const old = before.current
    if (!old) return
    before.current = null
    // 화면 길이가 달라지니 위에서부터 다시 본다. 날아오는 자리는 지금 화면 그대로 쓴다.
    window.scrollTo({ top: 0, behavior: 'instant' })
    for (const [index, print] of prints().entries()) {
      const box = old.get(print.dataset.print!)
      if (box) void fly(print, box, { duration: 720 })
      else appear(print, 180 + index * 9)
    }
  }, [gathered])

  return (
    <div ref={root} className={styles.home} data-gathered={gathered}>
      <h1 className="sr-only">{company.name}</h1>
      <div className={styles.top}>
        <p>{hero.body}</p>
        <div role="group" aria-label="사진 놓는 방법">
          <Button
            variant="plain"
            size="none"
            aria-pressed={!gathered}
            onClick={() => arrange(false)}
          >
            {words.scatter}
          </Button>
          <Button variant="plain" size="none" aria-pressed={gathered} onClick={() => arrange(true)}>
            {words.gather}
          </Button>
        </div>
      </div>
      {all.length === 0 ? (
        <p className={styles.empty}>현재 공개한 시리즈가 없습니다.</p>
      ) : gathered ? (
        <Gathered groups={groups} />
      ) : (
        <Scattered photos={scattered} />
      )}
      <Viewer photos={list} photo={opened} />
    </div>
  )
}
