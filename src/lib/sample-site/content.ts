import type { ImageAsset } from '@/lib/image'
import type { SiteContent, WorkView } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 사진가와 사진 속 사람은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 책상과 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, [width, height]: readonly [number, number]): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
/** 시리즈마다 판형이 하나다. 세워서 찍은 사진만 가로세로가 바뀐다. */
const FOUR_FIVE = [1122, 1402] as const
const THREE_TWO = [1536, 1024] as const
const TWO_THREE = [1024, 1536] as const
const SQUARE = [1254, 1254] as const
const FOUR_THREE = [1448, 1086] as const
const THREE_FOUR = [1086, 1448] as const

export const content: SiteContent = {
  company: {
    name: 'Open Shade',
    email: 'hello@example.com',
    phone: '010-0000-0000',
    instagram: '',
    area: '서울을 중심으로 전국에서 촬영합니다.',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00',
  },
  hero: { body: '해를 비켜 그늘에서 찍습니다.' },
  about: {
    body: '프로필과 인터뷰 사진은 평소 지내는 집이나 일터에서 찍습니다. 공방에서는 작업 공간과 함께 손의 움직임, 도구를 쓰는 과정까지 담습니다.\n\n오픈 셰이드는 하늘은 보이지만 햇빛이 직접 닿지 않는 그늘을 뜻합니다. 처마 밑이나 건물 뒤편처럼 빛이 고른 곳에서 필름으로 찍고 직접 인화합니다.',
    photo: photo('about-wide', [1672, 940]),
    photoTall: photo('about-tall', THREE_FOUR),
    services: [
      { title: '인물', body: '프로필, 인터뷰, 가족사진은 익숙한 장소에서 한두 시간 정도 찍습니다.' },
      { title: '공간·풍경', body: '집과 가게의 실내부터 건물 외관과 주변 풍경까지 자연광으로 담습니다.' },
      { title: '정물', body: '제품과 음식, 작품은 창가에서 색과 질감이 잘 보이도록 찍습니다.' },
      { title: '일하는 모습', body: '작업장과 공방에서 손의 움직임과 도구를 가까이 찍습니다.' },
      { title: '책과 잡지', body: '원고의 흐름에 맞춰 여러 장을 한 시리즈로 촬영합니다.' },
    ],
    records: [],
  },
  choices: {
    timings: ['이번 달', '한두 달 안에', '특정 계절', '미정'],
    budgets: [
      '50만 원 미만',
      '50만 원 이상 150만 원 미만',
      '150만 원 이상 300만 원 이하',
      '300만 원 초과',
      '미정',
    ],
  },
  contact: {
    title: '촬영 문의',
    body: '날짜나 장소를 정하기 전에도 문의할 수 있습니다.',
  },
}

type Shot = [label: string, size?: readonly [number, number]]
type Sample = Pick<WorkView, 'id' | 'title' | 'field' | 'summary'> & {
  /** 시리즈의 판형. 크기를 따로 적지 않은 사진은 이 크기다. */
  size: readonly [number, number]
  /** 첫 화면에 흩어 놓을 사진의 번호. */
  home: number[]
  shots: Shot[]
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /series/low-tide */
const samples: Sample[] = [
  {
    id: 'sitters',
    title: 'Sitters',
    field: '인물',
    summary: '집 앞이나 일터 근처에서 자연광으로 찍은 인물 사진입니다.',
    size: FOUR_FIVE,
    home: [1, 3],
    shots: [
      ['연두 담 앞에서'],
      ['목욕탕 벽'],
      ['비 온 다음 날'],
      ['창고 옆'],
      ['마당 의자'],
      ['담쟁이'],
      ['수영을 마치고'],
      ['형제'],
    ],
  },
  {
    id: 'low-tide',
    title: 'Low Tide',
    field: '공간·풍경',
    summary: '흐린 날의 고른 빛 아래서 바닷가와 마을 골목을 한 시리즈로 담았습니다.',
    size: THREE_TWO,
    home: [1, 3],
    shots: [
      ['물이 빠진 자리'],
      ['방파제 옆 집들'],
      ['바다로 난 골목', TWO_THREE],
      ['그물'],
      ['돌아오는 길'],
      ['등대', TWO_THREE],
      ['말리는 중'],
      ['문 닫은 가게'],
    ],
  },
  {
    id: 'nobody-home',
    title: 'Nobody Home',
    field: '공간·풍경',
    summary: '빈 건물에 따로 조명을 두지 않고 창으로 드는 빛만으로 찍었습니다.',
    size: SQUARE,
    home: [2, 7],
    shots: [
      ['복도'],
      ['계단'],
      ['액자가 있던 벽'],
      ['물 없는 수영장'],
      ['창문 아홉 개'],
      ['객석'],
      ['의자 하나'],
      ['부엌'],
    ],
  },
  {
    id: 'by-hand',
    title: 'By Hand',
    field: '일하는 모습',
    summary: '얼굴을 드러내지 않고 손과 도구만으로 작업 과정을 보여 줍니다.',
    size: FOUR_THREE,
    home: [2],
    shots: [
      ['반죽'],
      ['제본'],
      ['물레', THREE_FOUR],
      ['구두'],
      ['모종'],
      ['재단', THREE_FOUR],
      ['대패'],
      ['바구니'],
    ],
  },
  {
    id: 'on-the-table',
    title: 'On the Table',
    field: '정물',
    summary: '같은 배경에 음식과 그릇을 하나씩 놓고 색과 질감에 초점을 맞췄습니다.',
    size: THREE_FOUR,
    home: [1, 3],
    shots: [
      ['감 세 알'],
      ['물컵과 꽃'],
      ['레몬'],
      ['그릇 세 개'],
      ['고등어'],
      ['달걀'],
      ['포도'],
    ],
  },
]

export const works: WorkView[] = samples.map(({ size, home, shots, ...work }) => ({
  ...work,
  photos: shots.map(([label, own], index) => ({
    label,
    image: photo(`${work.id}-${index + 1}`, own ?? size),
    home: home.includes(index + 1),
  })),
  published: true,
}))
