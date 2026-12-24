'use client'

import { useEffect, useRef } from 'react'
import { CameraIcon, XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { PHOTO_LIMIT } from '@/lib/site'

export type PickedPhoto = { file: File; url: string }

export function PhotoPicker({
  photos,
  onChange,
}: {
  photos: PickedPhoto[]
  onChange(photos: PickedPhoto[]): void
}) {
  const input = useRef<HTMLInputElement>(null)
  const urls = useRef<string[]>([])
  useEffect(() => () => urls.current.forEach((url) => URL.revokeObjectURL(url)), [])

  function add(files: File[]) {
    const added = files
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, PHOTO_LIMIT - photos.length)
      .map((file) => ({ file, url: URL.createObjectURL(file) }))
    urls.current.push(...added.map((photo) => photo.url))
    onChange([...photos, ...added])
  }

  return (
    <div className="grid grid-cols-3 gap-2 min-[560px]:grid-cols-5">
      {photos.map((photo, index) => (
        <div key={photo.url} className="relative aspect-square">
          <img src={photo.url} alt={`고른 사진 ${index + 1}`} className="size-full object-cover" />
          <Button
            variant="plain"
            size="none"
            aria-label={`사진 ${index + 1} 빼기`}
            className="absolute top-0 right-0 size-11 rounded-none bg-ink text-paper"
            onClick={() => onChange(photos.filter((item) => item !== photo))}
          >
            <XIcon className="size-5" />
          </Button>
        </div>
      ))}
      {photos.length < PHOTO_LIMIT ? (
        <Button
          variant="plain"
          size="none"
          className="aspect-square flex-col gap-1.5 rounded-none border border-ink/40 hover:border-ink"
          onClick={() => input.current?.click()}
        >
          <CameraIcon className="size-5" />
          사진 넣기
        </Button>
      ) : null}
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
          add([...(event.target.files ?? [])])
          event.target.value = ''
        }}
      />
    </div>
  )
}
