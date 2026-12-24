'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { closePhoto, showPhoto } from './address'
import { findPrint, fly } from './flight'
import { ratioOf, type TablePhoto } from './photos'
import styles from './viewer.module.css'

/** 책상에서 집어 든 사진은 그동안 자리를 비워 둔다. */
const setAway = (key: string, away: boolean) => findPrint(key)?.toggleAttribute('data-away', away)

/** 누른 사진이 그 자리에서 커지고, 넘기면 다음 사진이 제자리에서 올라온다. */
export function Viewer({ photos, photo }: { photos: TablePhoto[]; photo: TablePhoto | null }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const picture = useRef<HTMLImageElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  /** 쓸어 넘긴 손가락을 떼면서 생긴 클릭은 닫기가 아니다. */
  const swiped = useRef(false)
  /** 닫히는 동안에도 보고 있던 사진을 그대로 둔다. */
  const [shown, setShown] = useState(photo)
  if (photo && photo !== shown && photo.key !== shown?.key) setShown(photo)
  const key = photo?.key ?? null

  useLayoutEffect(() => {
    const [box, image] = [dialog.current, picture.current]
    if (!box || !image || !shown) return
    const print = findPrint(shown.key)
    if (key) {
      if (!box.open) {
        box.showModal()
        // 첫 단추 대신 창 전체에 초점을 둔다. 화살표와 Esc 는 그대로 듣는다.
        box.focus({ preventScroll: true })
      }
      box.removeAttribute('data-closing')
      if (print) void fly(image, print.getBoundingClientRect())
      setAway(key, true)
      return
    }
    if (!box.open) return
    box.setAttribute('data-closing', '')
    const landing = print ? fly(image, print.getBoundingClientRect(), { back: true, duration: 380 }) : null
    void Promise.resolve(landing).then(() => {
      setAway(shown.key, false)
      box.close()
      print?.focus({ preventScroll: true })
      setShown(null)
    })
    // `shown` 은 `key` 를 따라 바뀐다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const at = photos.findIndex((one) => one.key === shown?.key)
  const near = (step: number) => photos.at((at + step) % photos.length)
  useEffect(() => {
    if (!key) return
    for (const step of [1, -1]) {
      const next = near(step)
      if (next) new Image().src = next.image.url
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  function go(step: number) {
    const next = near(step)
    const image = picture.current
    if (!next || !shown || next.key === shown.key) return
    // 보던 사진은 제자리로 돌아간다.
    const print = findPrint(shown.key)
    if (print && image) {
      const ghost = image.cloneNode() as HTMLImageElement
      const own = image.getBoundingClientRect()
      ghost.className = styles.ghost
      ghost.alt = ''
      ghost.style.cssText = `left:${own.x}px;top:${own.y}px;width:${own.width}px;height:${own.height}px`
      dialog.current?.append(ghost)
      void fly(ghost, print.getBoundingClientRect(), { back: true, duration: 380 }).then(() => {
        ghost.remove()
        setAway(shown.key, false)
      })
    } else setAway(shown.key, false)
    showPhoto(next.key)
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    go(step)
  }
  /** 옆으로 쓸면 넘기고 아래로 쓸면 내려놓는다. */
  function onPointerUp(event: PointerEvent) {
    const from = swipe.current
    swipe.current = null
    if (!from) return
    const [dx, dy] = [event.clientX - from.x, event.clientY - from.y]
    swiped.current = Math.hypot(dx, dy) > 10
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    else if (dy > 70) closePhoto()
  }
  const surface = {
    onClick() {
      if (!swiped.current) closePhoto()
    },
    onPointerDown(event: PointerEvent) {
      swiped.current = false
      swipe.current =
        event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY }
    },
    onPointerUp,
  }

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      tabIndex={-1}
      aria-label={shown ? `${shown.work.title}, ${shown.label}` : undefined}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault()
        closePhoto()
      }}
    >
      {shown ? (
        <>
          <div className={styles.scrim} {...surface} />
          <img
            key={shown.key}
            ref={picture}
            className={styles.picture}
            src={shown.image.url}
            alt={`${shown.work.title}, ${shown.label}`}
            width={shown.image.width}
            height={shown.image.height}
            draggable={false}
            style={
              {
                '--r': ratioOf(shown.image).toFixed(4),
                backgroundImage: `url("${shown.image.thumb ?? shown.image.url}")`,
              } as CSSProperties
            }
            {...surface}
          />
          <div className={styles.caption}>
            <p>
              <strong>{shown.work.title}</strong>
              {shown.label}
            </p>
            <p className={styles.count}>
              {at + 1} / {photos.length}
            </p>
            <div className={styles.controls}>
              <Button variant="plain" size="none" onClick={() => go(-1)}>
                이전
              </Button>
              <Button variant="plain" size="none" onClick={() => go(1)}>
                다음
              </Button>
              <Link href={`/series/${shown.work.id}?p=${shown.no}`}>시리즈 보기</Link>
              <Button variant="plain" size="none" onClick={() => closePhoto()}>
                닫기
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  )
}
