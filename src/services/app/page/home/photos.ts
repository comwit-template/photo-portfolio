import type { ImageAsset } from '@/lib/image'
import { HOME_PHOTOS, type WorkView } from '@/lib/site'

export type TablePhoto = {
  /** 주소에도 쓴다: /?photo=sitters-1 */
  key: string
  label: string
  image: ImageAsset
  /** 시리즈 안에서의 번호. 1부터. */
  no: number
  work: Pick<WorkView, 'id' | 'title' | 'field'>
}

export const ratioOf = ({ width, height }: ImageAsset) => width / height

const toPhotos = (work: WorkView): (TablePhoto & { home: boolean })[] =>
  work.photos.map(({ label, image, home }, index) => ({
    key: `${work.id}-${index + 1}`,
    label,
    image,
    home,
    no: index + 1,
    work: { id: work.id, title: work.title, field: work.field },
  }))

/** 첫 화면에 흩어 놓을 사진. 고른 것이 하나도 없으면 시리즈마다 앞에서 두 장씩 놓는다. */
export function scatteredPhotos(works: WorkView[]): TablePhoto[] {
  const all = works.flatMap(toPhotos)
  const picked = all.filter((photo) => photo.home)
  return (picked.length ? picked : all.filter((photo) => photo.no <= 2)).slice(0, HOME_PHOTOS)
}

export const gatheredPhotos = (works: WorkView[]): TablePhoto[][] =>
  works.map(toPhotos).filter((photos) => photos.length > 0)
