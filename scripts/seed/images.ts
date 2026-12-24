import 'server-only'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import sharp from 'sharp'
import { IMAGE_EDGE, THUMB_EDGE, type ImageAsset } from '../../src/lib/image'
import { createPresignedUploadUrl } from '../../src/server/storage'

/** 관리자에서 올리는 사진과 같은 크기로 만든다. */
async function prepare(file: string | Buffer, edge: number, quality: number) {
  const { data, info } = await sharp(file)
    .rotate()
    .resize(edge, edge, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality })
    .toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

async function store(data: Buffer): Promise<string> {
  const ticket = await createPresignedUploadUrl('photo.webp', 'image/webp', 'site')
  if (!ticket.publicUrl) throw new Error('공개 저장소가 필요합니다.')
  const response = await fetch(ticket.url, {
    method: ticket.method,
    headers: ticket.headers,
    body: new Uint8Array(data),
  })
  if (!response.ok) throw new Error(`사진 업로드 실패 (${response.status})`)
  return ticket.publicUrl
}

async function upload(file: string): Promise<ImageAsset> {
  const full = await prepare(file, IMAGE_EDGE, 80)
  const small = await prepare(full.data, THUMB_EDGE, 75)
  const [url, thumb] = [await store(full.data), await store(small.data)]
  return { url, thumb, width: full.width, height: full.height }
}

/** 올린 사진은 기록해 두고 다시 실행할 때 건너뛴다. */
export async function uploadPhotos(
  files: Record<string, string>,
  record: string,
): Promise<Record<string, ImageAsset>> {
  const done: Record<string, ImageAsset> = existsSync(record)
    ? JSON.parse(readFileSync(record, 'utf8'))
    : {}
  mkdirSync(dirname(record), { recursive: true })
  for (const [key, file] of Object.entries(files)) {
    if (done[key]) continue
    done[key] = await upload(file)
    writeFileSync(record, JSON.stringify(done, null, 2))
  }
  return done
}
