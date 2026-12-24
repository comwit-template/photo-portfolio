'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { useParams, useSearchParams } from 'next/navigation'
import { firstWorks, siteCopy, type WorkView } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { useWork } from '@/services/app/state/work'
import { Reel } from './reel'
import styles from './series-detail.module.css'

export default function SeriesDetail() {
  const { id } = useParams<{ id?: string }>()
  const start = Number(useSearchParams().get('p') ?? 1)
  const work = useWork((state) => ({
    detail: state.detail.suspend(id ?? keepPreviousKey),
    list: state.list.load(firstWorks),
  }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <NotFound />
  const { items } = work.list.data
  const at = items.findIndex((one) => one.id === item.id)
  const next = items.length > 1 ? items[(at + 1) % items.length] : undefined
  return (
    <article key={item.id}>
      <Reel work={item} start={Number.isInteger(start) ? start - 1 : 0} />
      <div className={styles.about}>
        <p className={styles.field}>{item.field}</p>
        <p>{item.summary}</p>
        <Link href={`/contact?work=${item.id}`}>이런 촬영 문의하기</Link>
      </div>
      {next ? <Next work={next} /> : null}
    </article>
  )
}

function Next({ work }: { work: WorkView }) {
  return (
    <Link href={`/series/${work.id}`} className={styles.next}>
      <span>다음 시리즈</span>
      <strong>{work.title}</strong>
      <span className={styles.preview}>
        {work.photos.slice(0, 4).map(({ image }) => (
          <img
            key={image.url}
            src={image.thumb ?? image.url}
            alt=""
            width={image.width}
            height={image.height}
            loading="lazy"
            style={{ '--r': image.width / image.height } as CSSProperties}
          />
        ))}
      </span>
    </Link>
  )
}

function NotFound() {
  return (
    <div className={styles.missing}>
      <h1>없는 시리즈예요.</h1>
      <Link href="/series">{siteCopy.label.series} 보기</Link>
    </div>
  )
}
