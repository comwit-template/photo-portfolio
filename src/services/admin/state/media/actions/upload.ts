import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { putImage, resizeImage, THUMB_EDGE, type ImageAsset } from '@/lib/image'
import type { UploadType } from '@/lib/site'
import { media as api } from '@/services/admin/api/media'
import { media } from '../model'
import type { MediaActions } from '../types'

async function store(blob: Blob) {
  const ticket = await api.prepare(blob.type as UploadType)
  await putImage(ticket, blob)
  return ticket.publicUrl
}

export const uploadActions = action<MediaActions>(({ state }) => {
  class UploadActions {
    private model = state(media)

    async upload(file: File): Promise<ImageAsset | null> {
      this.model.uploading += 1
      try {
        const full = await resizeImage(file)
        const small = await resizeImage(full.blob, { maxEdge: THUMB_EDGE, quality: 0.75 })
        const [url, thumb] = await Promise.all([store(full.blob), store(small.blob)])
        return { url, thumb, width: full.width, height: full.height }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : '사진을 올리지 못했어요.')
        return null
      } finally {
        this.model.uploading -= 1
      }
    }
  }
  return new UploadActions()
})
