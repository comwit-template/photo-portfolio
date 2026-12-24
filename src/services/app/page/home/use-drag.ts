'use client'

import { useEffect, useRef, type PointerEvent, type RefObject } from 'react'
import type { Offset } from '@/services/app/state/table'

type Press = {
  id: number
  x: number
  y: number
  from: Offset
  /** 책상 밖으로 나가지 않게 움직일 수 있는 거리(px). */
  room: { left: number; right: number; up: number; down: number }
  desk: DOMRect
  lifted: boolean
  timer?: number
  last: { x: number; y: number; at: number; vx: number; vy: number }
}
/** 손가락은 이만큼 누르고 있으면 사진을 집는다. 그 전에 위아래로 움직이면 화면을 내린다. */
const HOLD = 220
const SLOP = 6
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function place(element: HTMLElement, { x, y }: Offset) {
  element.style.setProperty('--dx', `${x}cqw`)
  element.style.setProperty('--dy', `${y}cqh`)
}

/** 사진을 끌어 옮긴다. 놓으면 밀던 쪽으로 조금 미끄러진다. */
export function useDrag(
  target: RefObject<HTMLButtonElement | null>,
  { offset, onLift, onDrop }: { offset: Offset; onLift(): void; onDrop(offset: Offset): void },
) {
  const press = useRef<Press | null>(null)
  const dragged = useRef(false)

  // 집은 뒤에는 화면이 따라 내려가지 않게 한다. React 의 onTouchMove 로는 막을 수 없다.
  useEffect(() => {
    const element = target.current
    const hold = (event: TouchEvent) => {
      if (press.current?.lifted) event.preventDefault()
    }
    element?.addEventListener('touchmove', hold, { passive: false })
    return () => element?.removeEventListener('touchmove', hold)
  }, [target])

  function lift(now: Press) {
    now.lifted = true
    clearTimeout(now.timer)
    target.current?.setAttribute('data-lifted', '')
    onLift()
  }

  function at(now: Press, x: number, y: number): Offset {
    const dx = clamp(x - now.x, -now.room.left, now.room.right)
    const dy = clamp(y - now.y, -now.room.up, now.room.down)
    return {
      x: now.from.x + (dx / now.desk.width) * 100,
      y: now.from.y + (dy / now.desk.height) * 100,
    }
  }

  function end(event: PointerEvent, thrown: boolean) {
    const now = press.current
    press.current = null
    clearTimeout(now?.timer)
    if (!now?.lifted) return
    target.current?.removeAttribute('data-lifted')
    const { x, y, vx, vy, at: when } = now.last
    if (Math.hypot(x - now.x, y - now.y) < SLOP) {
      if (target.current) place(target.current, now.from)
      return
    }
    dragged.current = true
    const glide = thrown && event.timeStamp - when < 60 ? 110 : 0
    const next = at(now, x + vx * glide, y + vy * glide)
    if (target.current) place(target.current, next)
    onDrop(next)
  }

  return {
    /** 끌고 난 뒤에 따라오는 클릭이면 참. */
    wasDragged: () => dragged.current,
    handlers: {
      onPointerDown(event: PointerEvent<HTMLButtonElement>) {
        dragged.current = false
        const desk = event.currentTarget.offsetParent?.getBoundingClientRect()
        if (event.button !== 0 || !event.isPrimary || !desk) return
        const box = event.currentTarget.getBoundingClientRect()
        const [cx, cy] = [box.x + box.width / 2 - desk.x, box.y + box.height / 2 - desk.y]
        const { clientX: x, clientY: y } = event
        const now: Press = {
          id: event.pointerId,
          x,
          y,
          from: offset,
          room: {
            left: cx - desk.width * 0.03,
            right: desk.width * 0.97 - cx,
            up: cy - desk.height * 0.03,
            down: desk.height * 0.97 - cy,
          },
          desk,
          lifted: false,
          last: { x, y, at: event.timeStamp, vx: 0, vy: 0 },
        }
        if (event.pointerType === 'touch')
          now.timer = window.setTimeout(() => {
            navigator.vibrate?.(8)
            lift(now)
          }, HOLD)
        // 빨리 끌어 사진 밖으로 벗어나도 놓치지 않는다. 손가락은 브라우저가 알아서 붙잡는다.
        else event.currentTarget.setPointerCapture(event.pointerId)
        press.current = now
      },
      onPointerMove(event: PointerEvent<HTMLButtonElement>) {
        const now = press.current
        if (!now || event.pointerId !== now.id) return
        const [dx, dy] = [Math.abs(event.clientX - now.x), Math.abs(event.clientY - now.y)]
        if (!now.lifted) {
          if (Math.max(dx, dy) < SLOP) return
          // 손가락이 위아래로 먼저 움직였으면 화면을 내리는 중이다.
          if (event.pointerType === 'touch' && dy >= dx) {
            clearTimeout(now.timer)
            press.current = null
            return
          }
          lift(now)
        }
        const time = Math.max(1, event.timeStamp - now.last.at)
        now.last = {
          x: event.clientX,
          y: event.clientY,
          at: event.timeStamp,
          vx: (event.clientX - now.last.x) / time,
          vy: (event.clientY - now.last.y) / time,
        }
        place(event.currentTarget, at(now, event.clientX, event.clientY))
      },
      onPointerUp: (event: PointerEvent<HTMLButtonElement>) => end(event, true),
      onPointerCancel: (event: PointerEvent<HTMLButtonElement>) => end(event, false),
    },
  }
}
