import type { CSSProperties } from 'react'
import type { ImageAsset } from '@/lib/image'
import { ratioOf } from './photos'

/** 사진 한가운데의 자리와 크기. 자리는 책상에 대한 %, 크기는 넓이가 같은 정사각형의 한 변이다. */
type Slot = readonly [x: number, y: number, size: number]

/** 아홉 자리. 비율이 다른 사진이 와도 넓이가 같아 서로 크게 부딪치지 않는다. */
const WIDE: Slot[] = [
  [35, 38.4, 26],
  [55.6, 76.4, 12],
  [78.6, 21.2, 18.6],
  [56.2, 17, 11.4],
  [11.8, 19.6, 10.6],
  [74.4, 67.2, 16.4],
  [11.8, 68.4, 13.8],
  [92.6, 56, 10.6],
  [34, 84.6, 9.4],
]
const PHONE: Slot[] = [
  [64, 13.4, 55],
  [77, 73, 39],
  [32.5, 34, 45],
  [80, 36, 31],
  [19.5, 9.4, 26],
  [67.5, 54, 43],
  [30.5, 69, 42],
  [20, 52, 31],
  [35, 87, 36],
]

/** 두 화면의 자리를 함께 적어 두고 어느 쪽을 쓸지는 CSS가 고른다. 첫 HTML부터 제자리에 있다. */
export function slotStyle(index: number, image: ImageAsset): CSSProperties {
  const [x, y, s] = WIDE[index % WIDE.length]
  const [px, py, ps] = PHONE[index % PHONE.length]
  return {
    '--x': x,
    '--y': y,
    '--s': s,
    '--px': px,
    '--py': py,
    '--ps': ps,
    '--root': Math.sqrt(ratioOf(image)).toFixed(4),
    '--i': index,
  } as CSSProperties
}
