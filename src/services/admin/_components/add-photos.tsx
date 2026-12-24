'use client'

import { useRef } from 'react'
import { ImagePlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { useMedia } from '@/services/admin/state/media'

/** 여러 장을 한 번에 고른다. 고른 순서대로 한 장씩 올려 붙인다. */
export function AddPhotos({
  room,
  className,
  onAdd,
}: {
  /** 더 넣을 수 있는 수. */
  room: number
  className?: string
  onAdd(images: ImageAsset[]): void
}) {
  const input = useRef<HTMLInputElement>(null)
  const media = useMedia((state) => ({ uploading: state.uploading, actions: state.actions }))
  if (room <= 0) return null

  async function add(files: File[]) {
    const images: ImageAsset[] = []
    for (const file of files.slice(0, room)) {
      const image = await media.actions.upload(file)
      if (image) images.push(image)
    }
    if (images.length) onAdd(images)
  }

  return (
    <>
      <Button
        variant="plain"
        size="none"
        disabled={media.uploading > 0}
        className={cn(
          'w-full flex-col rounded-control border border-dashed border-input bg-muted text-label font-semibold',
          className,
        )}
        onClick={() => input.current?.click()}
      >
        <ImagePlusIcon className="size-5" />
        {media.uploading ? '올리는 중…' : '사진 넣기'}
      </Button>
      <Input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        bare
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={(event) => {
          const files = [...(event.currentTarget.files ?? [])]
          event.currentTarget.value = ''
          void add(files)
        }}
      />
    </>
  )
}
