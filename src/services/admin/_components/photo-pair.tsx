'use client'

import { Button } from '@/lib/components/ui/button'
import type { ImageAsset } from '@/lib/image'
import { PhotoField } from './photo-field'

/** 큰 자리에 쓰는 사진 한 벌. 휴대폰용 세로 사진은 없어도 된다. */
export function PhotoPair({
  label,
  image,
  tall,
  onChange,
}: {
  label: string
  image: ImageAsset | null
  tall: ImageAsset | null
  onChange(change: { image?: ImageAsset; tall?: ImageAsset | null }): void
}) {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="w-full max-w-xs space-y-2">
        <PhotoField
          label={label}
          image={image}
          className="[&_img]:object-contain"
          onChange={(next) => onChange({ image: next })}
        />
        <p className="text-label text-muted-foreground">넓은 화면</p>
      </div>
      <div className="w-[180px] space-y-2">
        <PhotoField
          label={`${label} 휴대폰용`}
          image={tall}
          className="[&_button]:aspect-[3/4]"
          onChange={(next) => onChange({ tall: next })}
        />
        <div className="flex items-center justify-between">
          <p className="text-label text-muted-foreground">휴대폰 (세로)</p>
          {tall ? (
            <Button variant="ghost" size="sm" onClick={() => onChange({ tall: null })}>
              빼기
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
