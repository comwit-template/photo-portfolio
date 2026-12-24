'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { openPhoto } from './address'
import styles from './home.module.css'
import { ratioOf, type TablePhoto } from './photos'

const sum = (photos: TablePhoto[]) =>
  photos.reduce((total, { image }) => total + ratioOf(image), 0)

/** 휴대폰에서는 한 줄의 폭을 꽉 채운다. 가로 비율을 더해 이만큼 되면 다음 줄로 넘긴다. */
const PHONE_ROW = 2.9
function toRows(photos: TablePhoto[]) {
  const rows: TablePhoto[][] = []
  for (const photo of photos) {
    const row = rows.at(-1)
    if (!row || sum(row) >= PHONE_ROW) rows.push([photo])
    else row.push(photo)
  }
  return rows
}

/** 시리즈마다 한 줄. 넓은 화면에서는 모든 사진의 높이가 같다. */
export function Gathered({ groups }: { groups: TablePhoto[][] }) {
  // 가장 긴 줄이 한 줄에 들어가는 높이.
  const fit = groups
    .map((photos) => `(100cqw - 2px - var(--name) - ${photos.length - 1} * var(--gap)) / ${sum(photos).toFixed(3)}`)
    .join(', ')
  return (
    <div className={styles.sheet} style={{ '--rows': groups.length } as CSSProperties}>
      <div className={styles.sheetRows} style={{ '--fit': `min(${fit})` } as CSSProperties}>
        {groups.map((photos) => {
          const { id, title, field } = photos[0].work
          return (
            <section key={id} className={styles.group}>
              <h2>
                <Link href={`/series/${id}`}>
                  {title}
                  <span>{field}</span>
                </Link>
              </h2>
              <div className={styles.prints}>
                {toRows(photos).map((row, at, rows) => (
                  <div
                    key={row[0].key}
                    className={styles.row}
                    // 덜 찬 마지막 줄의 사진이 윗줄보다 커지지 않게 빈자리를 남긴다.
                    style={
                      {
                        '--rest':
                          at === rows.length - 1 ? Math.max(0, PHONE_ROW - sum(row)).toFixed(3) : 0,
                      } as CSSProperties
                    }
                  >
                    {row.map((photo) => (
                      <Button
                        key={photo.key}
                        variant="plain"
                        size="none"
                        className={styles.small}
                        data-print={photo.key}
                        aria-label={`${title}, ${photo.label}`}
                        style={{ '--r': ratioOf(photo.image).toFixed(4) } as CSSProperties}
                        onClick={() => openPhoto(photo.key)}
                      >
                        <img
                          src={photo.image.thumb ?? photo.image.url}
                          alt=""
                          width={photo.image.width}
                          height={photo.image.height}
                          draggable={false}
                          decoding="sync"
                        />
                      </Button>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
