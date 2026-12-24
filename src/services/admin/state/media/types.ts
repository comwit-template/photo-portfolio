import type { ImageAsset } from '@/lib/image'

export type MediaState = { uploading: number }
export type MediaActions = {
  /** 사진을 줄여 올리고 저장할 값을 돌려준다. 실패하면 이유를 알리고 null. */
  upload(file: File): Promise<ImageAsset | null>
}
