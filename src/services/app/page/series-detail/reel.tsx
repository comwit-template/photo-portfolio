'use client'

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { WorkView } from '@/lib/site'
import styles from './series-detail.module.css'

/** 한 장씩 크게 본다. 손가락으로 쓸거나 화살표를 누르거나 옆 사진을 누르면 넘어간다. */
export function Reel({ work, start }: { work: WorkView; start: number }) {
  const { photos } = work
  const first = Math.min(photos.length - 1, Math.max(0, start))
  const track = useRef<HTMLOListElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(first)

  function show(index: number, behavior: ScrollBehavior = 'smooth') {
    const box = track.current
    const slide = box?.children[index] as HTMLElement | undefined
    if (!box || !slide) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    box.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - box.clientWidth / 2,
      behavior: calm ? 'instant' : behavior,
    })
  }

  useLayoutEffect(() => {
    if (first) show(first, 'instant')
  }, [first])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (!step || event.altKey || event.metaKey || event.ctrlKey) return
      event.preventDefault()
      show(at + step)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [at])

  // 사진이 많은 시리즈에서도 지금 보는 작은 사진이 줄 안에 보인다.
  useEffect(() => {
    const row = thumbs.current
    const thumb = row?.children[at] as HTMLElement | undefined
    if (row && thumb)
      row.scrollTo({ left: thumb.offsetLeft - row.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2 })
  }, [at])

  /** 한가운데에 가장 가까운 사진이 지금 보는 사진이다. */
  function onScroll() {
    const box = track.current
    if (!box) return
    const middle = box.scrollLeft + box.clientWidth / 2
    const far = [...box.children].map((slide) => {
      const { offsetLeft, offsetWidth } = slide as HTMLElement
      return Math.abs(offsetLeft + offsetWidth / 2 - middle)
    })
    setAt(far.indexOf(Math.min(...far)))
  }

  return (
    <section className={styles.reel} aria-label={`${work.title} 사진`}>
      <ol ref={track} className={styles.track} onScroll={onScroll}>
        {photos.map(({ label, image }, index) => (
          <li
            key={image.url}
            aria-current={index === at ? 'true' : undefined}
            style={{ '--r': image.width / image.height } as CSSProperties}
            onClick={() => show(index)}
          >
            <img
              src={image.url}
              alt={`${work.title}, ${label}`}
              width={image.width}
              height={image.height}
              loading={Math.abs(index - first) < 2 ? 'eager' : 'lazy'}
              fetchPriority={index === first ? 'high' : undefined}
              draggable={false}
              style={{ backgroundImage: `url("${image.thumb ?? image.url}")` }}
            />
          </li>
        ))}
      </ol>
      <div className={styles.caption}>
        <h1>{work.title}</h1>
        <Link className={styles.inquire} href={`/contact?work=${work.id}`}>
          이 시리즈로 촬영 문의
        </Link>
        <p aria-live="polite">{photos[at].label}</p>
        <p className={styles.count}>
          {at + 1} / {photos.length}
        </p>
        {/* 휴대폰에서는 단추 대신 작은 사진을 눌러 건너뛴다. */}
        <div ref={thumbs} className={styles.thumbs}>
          {photos.map(({ label, image }, index) => (
            <Button
              key={image.url}
              variant="plain"
              size="none"
              aria-label={label}
              aria-pressed={index === at}
              onClick={() => show(index)}
            >
              <img
                src={image.thumb ?? image.url}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
              />
            </Button>
          ))}
        </div>
        <div className={styles.steps}>
          <Button variant="plain" size="none" disabled={at === 0} onClick={() => show(at - 1)}>
            이전
          </Button>
          <Button
            variant="plain"
            size="none"
            disabled={at === photos.length - 1}
            onClick={() => show(at + 1)}
          >
            다음
          </Button>
        </div>
      </div>
    </section>
  )
}
