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
    area: '서울, 그리고 어디든',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00',
  },
  hero: { body: '해를 비켜 그늘에서 찍습니다.' },
  about: {
    body: '오픈 셰이드는 하늘은 트여 있고 해만 가려진 자리를 말합니다. 처마 밑이나 건물 뒤편, 골목의 북쪽 벽 같은 곳입니다. 그곳의 빛은 고르고 조용해서 얼굴도 물건도 제 색을 냅니다.\n\n조명을 세우는 대신 그늘을 찾아 걷습니다. 사람을 만나면 먼저 이야기를 나누고, 장소에 가면 한 바퀴를 돌아본 뒤에 카메라를 꺼냅니다. 필름으로 찍고 직접 인화한 다음, 책상에 늘어놓고 오래 봅니다.',
    photo: photo('about-wide', [1672, 940]),
    photoTall: photo('about-tall', THREE_FOUR),
    services: [
      { title: '인물', body: '프로필, 인터뷰, 가족. 익숙한 장소에서 한두 시간쯤 찍습니다.' },
      { title: '공간', body: '집, 가게, 오래된 건물. 해가 넘어간 뒤의 고른 빛을 기다립니다.' },
      { title: '물건', body: '제품과 음식, 작품. 창을 등진 책상 하나면 충분합니다.' },
      { title: '일하는 모습', body: '작업장과 공방에서 손과 도구를 가까이 담습니다.' },
      { title: '책과 잡지', body: '글에 맞춰 여러 장을 한 흐름으로 찍습니다.' },
    ],
    // 이력은 지어내지 않는다. 적을 자리만 보여 준다.
    records: [
      { title: '전시', lines: ['0000 전시 이름, 장소', '0000 전시 이름, 장소'] },
      { title: '출판', lines: ['0000 책 이름, 출판사'] },
      { title: '함께한 곳', lines: ['매체나 브랜드 이름'] },
    ],
  },
  choices: {
    timings: ['이번 달', '한두 달 안에', '계절을 기다려서', '아직 몰라요'],
    budgets: ['50만 원 아래', '50 – 150만 원', '150 – 300만 원', '300만 원 위', '아직 몰라요'],
  },
  contact: {
    title: '무엇을 찍고 싶으세요?',
    body: '날짜와 장소가 정해지지 않았어도 괜찮아요.',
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
    summary: '집 앞, 가게 뒤, 늘 지나던 담벼락. 저마다 가장 익숙한 그늘에 앉아 달라고 했습니다.',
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
    field: '바다 마을',
    summary: '물이 빠진 뒤에야 보이는 것들이 있습니다. 흐린 날만 골라 같은 마을을 걸었습니다.',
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
    field: '빈 건물',
    summary: '사람이 떠난 건물에도 낮은 옵니다. 불을 켜지 않고, 창으로 드는 빛만으로 찍었습니다.',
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
    field: '손으로 하는 일',
    summary: '얼굴은 찍지 않았습니다. 오래 해 온 일은 손에 먼저 보입니다.',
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
    summary: '아침마다 책상 위에 하나씩 올려놓고 해가 들기 전까지 바라봤습니다.',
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
