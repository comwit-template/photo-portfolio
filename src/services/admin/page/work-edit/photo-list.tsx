'use client'

import { ArrowLeftIcon, ArrowRightIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import type { WorkPhoto } from '@/lib/site'
import { AddPhotos, PhotoField } from '@/services/admin/_components'

const MAX = 40

/** 시리즈의 사진. 자르지 않고 보여 주고, 첫 화면에 놓을 것을 고른다. */
export function PhotoList({
  photos,
  onChange,
}: {
  photos: WorkPhoto[]
  onChange(photos: WorkPhoto[]): void
}) {
  const replace = (index: number, change: Partial<WorkPhoto>) =>
    onChange(photos.map((photo, i) => (i === index ? { ...photo, ...change } : photo)))
  function move(index: number, to: number) {
    const next = [...photos]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
      {photos.map((photo, index) => (
        <div key={photo.image.url + index} className="space-y-2">
          <PhotoField
            label={photo.label || `사진 ${index + 1}`}
            image={photo.image}
            className="[&_button]:aspect-square"
            onChange={(image) => replace(index, { image })}
          />
          <Input
            aria-label={`사진 ${index + 1} 이름`}
            value={photo.label}
            maxLength={30}
            onChange={(event) => replace(index, { label: event.target.value })}
          />
          <div className="flex items-center">
            <label className="flex min-h-9 cursor-pointer items-center gap-2 text-label font-semibold">
              <Checkbox
                checked={photo.home}
                onCheckedChange={(checked) => replace(index, { home: checked === true })}
              />
              첫 화면
            </label>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto size-8"
              aria-label={`사진 ${index + 1} 앞으로`}
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={`사진 ${index + 1} 뒤로`}
              disabled={index === photos.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowRightIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={`사진 ${index + 1} 빼기`}
              onClick={() => onChange(photos.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      <AddPhotos
        room={MAX - photos.length}
        className="aspect-square"
        onAdd={(images) =>
          onChange([
            ...photos,
            ...images.map((image, i) => ({
              image,
              label: `사진 ${photos.length + i + 1}`,
              home: false,
            })),
          ])
        }
      />
    </div>
  )
}
