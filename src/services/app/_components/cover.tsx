'use client'

import type { ImageAsset } from '@/lib/image'

const set = ({ thumb, url, width, height }: ImageAsset) =>
  thumb
    ? `${thumb} ${Math.round(width * Math.min(1, 720 / Math.max(width, height)))}w, ${url} ${width}w`
    : `${url} ${width}w`

/** 소개의 큰 사진. 바로 보이므로 먼저 부른다. 휴대폰에서는 같은 장면을 세로로 다시 만든 사진을 쓴다. */
export function Cover({
  image,
  tall,
  alt,
  sizes = '(max-width: 1200px) 66vw, 60vw',
}: {
  image: ImageAsset
  tall: ImageAsset | null
  alt: string
  sizes?: string
}) {
  const phone = tall ?? image
  return (
    <picture>
      <source
        media="(max-width: 800px)"
        srcSet={set(phone)}
        sizes="100vw"
        width={phone.width}
        height={phone.height}
      />
      <img
        src={image.url}
        srcSet={set(image)}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  )
}
