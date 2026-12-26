'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Pager } from '@/lib/components/ui/pager'
import { siteCopy, WORKS_PER_PAGE, type WorkView } from '@/lib/site'
import { useWork } from '@/services/app/state/work'
import styles from './series.module.css'

export default function SeriesPage() {
  const work = useWork((state) => ({
    list: state.list.suspend({ page: state.page, limit: WORKS_PER_PAGE }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  return (
    <div className={styles.page}>
      <h1 className="sr-only">{siteCopy.label.series}</h1>
      {items.length === 0 ? <p className={styles.empty}>현재 공개한 시리즈가 없습니다.</p> : null}
      {items.map((item) => (
        <Strip key={item.id} work={item} />
      ))}
      <Pager className="mt-16" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </div>
  )
}

/** 시리즈 하나가 옆으로 길게 이어진다. 누른 사진부터 크게 본다. */
function Strip({ work }: { work: WorkView }) {
  const href = `/series/${work.id}`
  return (
    <section className={styles.series}>
      <header>
        <h2>
          <Link href={href}>{work.title}</Link>
        </h2>
        <p className={styles.field}>{work.field}</p>
        <p className={styles.summary}>{work.summary}</p>
        <p className={styles.count}>{work.photos.length}장</p>
      </header>
      <div className={styles.strip}>
        {work.photos.map(({ label, image }, index) => (
          <Link key={image.url} href={index ? `${href}?p=${index + 1}` : href}>
            <img
              src={image.thumb ?? image.url}
              alt={`${work.title}, ${label}`}
              width={image.width}
              height={image.height}
              loading="lazy"
              style={{ '--r': image.width / image.height } as CSSProperties}
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
