import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, workRepository } from '../../src/server/repository'

const { content, works } = sampleData

/** 견본이 쓰는 사진. 키는 `/site/sitters-1.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const { photo, photoTall } = content.about
  const images = [
    photo,
    ...(photoTall ? [photoTall] : []),
    ...works.flatMap((work) => work.photos.map(({ image }) => image)),
  ]
  return Object.fromEntries(images.map(({ url }) => [url, `public${url}`]))
}

/**
 * 견본 정보, 화면, 시리즈를 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 시리즈를 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  let added = 0
  for (const [index, { id, ...work }] of works.entries()) {
    if (await workRepository.exists(id)) continue
    await workRepository.create(
      { ...work, photos: work.photos.map((item) => ({ ...item, image: photos[item.image.url] })) },
      id,
      index,
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept)
    await siteRepository.save({
      ...content,
      about: {
        ...content.about,
        photo: photos[content.about.photo.url],
        photoTall: content.about.photoTall && photos[content.about.photoTall.url],
      },
    } satisfies SiteContent)
  return { added, siteKept }
}
