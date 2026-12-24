'use client'

import { useRef } from 'react'
import { ImagePlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { useMedia } from '@/services/admin/state/media'

/** 사진을 누르면 바꾼다. 고르자마자 줄여서 올린다. */
export function PhotoField({
  label,
  image,
  className,
  onChange,
}: {
  label: string
  image: ImageAsset | null
  className?: string
  onChange(image: ImageAsset): void
}) {
  const input = useRef<HTMLInputElement>(null)
  const media = useMedia((state) => ({ uploading: state.uploading, actions: state.actions }))
  return (
    <div className={className}>
      <Button
        variant="plain"
        size="none"
        aria-label={`${label} ${image ? '바꾸기' : '넣기'}`}
        disabled={media.uploading > 0}
        className={cn(
          'group relative aspect-[4/3] w-full overflow-hidden rounded-control bg-muted',
          !image && 'border border-dashed border-input',
        )}
        onClick={() => input.current?.click()}
      >
        {image ? (
          <img
            src={image.thumb ?? image.url}
            alt={label}
            width={image.width}
            height={image.height}
            className="size-full object-contain"
          />
        ) : null}
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-label font-semibold',
            image &&
              'absolute inset-x-0 bottom-0 justify-center bg-ink/85 py-1.5 text-paper lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100',
          )}
        >
          <ImagePlusIcon className="size-4" />
          {media.uploading ? '올리는 중…' : image ? '바꾸기' : '사진 넣기'}
        </span>
      </Button>
      <Input
        ref={input}
        type="file"
        accept="image/*"
        bare
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={async (event) => {
          const field = event.currentTarget
          const file = field.files?.[0]
          const uploaded = file ? await media.actions.upload(file) : null
          field.value = ''
          if (uploaded) onChange(uploaded)
        }}
      />
    </div>
  )
}
