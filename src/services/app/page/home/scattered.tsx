'use client'

import { useRef, type CSSProperties, type KeyboardEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { useTable, type Offset } from '@/services/app/state/table'
import { openPhoto } from './address'
import styles from './home.module.css'
import type { TablePhoto } from './photos'
import { slotStyle } from './slots'
import { useDrag } from './use-drag'

const { table: words } = siteCopy
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
/** 자판으로 한 번에 옮기는 거리(책상에 대한 %). */
const STEP = 3
const HOME: Offset = { x: 0, y: 0 }

export function Scattered({ photos }: { photos: TablePhoto[] }) {
  const table = useTable((state) => ({
    moves: state.moves,
    stack: state.stack,
    actions: state.actions,
  }))
  const moved = photos.some(({ key }) => table.moves[key])

  /** 화살표는 다음 사진으로, 시프트와 함께 누르면 사진을 옮긴다. */
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, key: string) {
    const arrow = ARROWS[event.key]
    if (!arrow) return
    event.preventDefault()
    const [x, y] = arrow
    if (event.shiftKey) {
      const { x: dx, y: dy } = table.moves[key] ?? HOME
      table.actions.raise(key)
      table.actions.move(key, { x: dx + x * STEP, y: dy + y * STEP })
      return
    }
    const prints = [...(event.currentTarget.parentElement?.querySelectorAll('button') ?? [])]
    prints.at((prints.indexOf(event.currentTarget) + x + y) % prints.length)?.focus()
  }

  return (
    <>
      <p id="desk-keys" className="sr-only">
        화살표로 다음 사진, 시프트와 화살표로 옮기기, 엔터로 크게 보기
      </p>
      <div className={styles.desk}>
        {photos.map((photo, index) => (
          <Print
            key={photo.key}
            photo={photo}
            index={index}
            offset={table.moves[photo.key] ?? HOME}
            layer={table.stack.indexOf(photo.key) + 1}
            onKeyDown={(event) => onKeyDown(event, photo.key)}
          />
        ))}
      </div>
      <div className={styles.hint}>
        {moved ? (
          <Button variant="plain" size="none" onClick={table.actions.reset}>
            {words.reset}
          </Button>
        ) : (
          <p>
            <span>{words.hint.mouse}</span>
            <span>{words.hint.touch}</span>
          </p>
        )}
      </div>
    </>
  )
}

function Print({
  photo,
  index,
  offset,
  layer,
  onKeyDown,
}: {
  photo: TablePhoto
  index: number
  offset: Offset
  layer: number
  onKeyDown(event: KeyboardEvent<HTMLButtonElement>): void
}) {
  const { actions } = useTable((state) => ({ actions: state.actions }))
  const ref = useRef<HTMLButtonElement>(null)
  const drag = useDrag(ref, {
    offset,
    onLift: () => actions.raise(photo.key),
    onDrop: (next) => actions.move(photo.key, next),
  })
  return (
    <Button
      ref={ref}
      variant="plain"
      size="none"
      className={styles.print}
      data-print={photo.key}
      aria-label={`${photo.work.title}, ${photo.label}`}
      aria-describedby="desk-keys"
      style={
        {
          ...slotStyle(index, photo.image),
          '--dx': `${offset.x}cqw`,
          '--dy': `${offset.y}cqh`,
          zIndex: layer,
        } as CSSProperties
      }
      onKeyDown={onKeyDown}
      onClick={() => {
        if (!drag.wasDragged()) openPhoto(photo.key)
      }}
      onContextMenu={(event) => event.preventDefault()}
      {...drag.handlers}
    >
      <img
        src={photo.image.thumb ?? photo.image.url}
        alt=""
        width={photo.image.width}
        height={photo.image.height}
        draggable={false}
        decoding="sync"
        fetchPriority={index < 3 ? 'high' : undefined}
      />
    </Button>
  )
}
