import { z } from 'zod'

export { siteCopy } from './copy'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const link = z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.')

export const photoSchema = z.object({
  url: link,
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: link.optional(),
})
/** 하나만 고르는 답들. 같은 답이 두 번 있으면 어느 것을 눌렀는지 알 수 없다. */
const unique = (list: string[]) => new Set(list).size === list.length
const options = (max: number) => z
  .array(line(max))
  .min(1, '고를 답을 하나 이상 적어 주세요.')
  .max(10, '답은 10개까지 넣을 수 있어요.')
  .refine(unique, '같은 답이 두 번 있어요.')

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    email: z.email('이메일 주소를 확인해 주세요.').max(100),
    /** 비우면 화면에 나오지 않는다. */
    phone: z.string().max(20).regex(/^[0-9-]*$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    /** 아이디만 적는다. 주소는 화면이 만든다. */
    instagram: z
      .string()
      .trim()
      .transform((value) => value.replace(/^@/, ''))
      .pipe(z.string().regex(/^[A-Za-z0-9._]{0,30}$/, '인스타그램은 아이디만 적어 주세요.')),
    /** 찍으러 가는 곳. */
    area: optional(40),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
  }),
  hero: z.object({
    /** 첫 화면 귀퉁이의 한 문장. */
    body: line(60),
  }),
  about: z.object({
    /** 빈 줄로 문단을 나눈다. */
    body: line(800),
    photo: photoSchema,
    /** 휴대폰에서 대신 쓰는 세로 사진. 없으면 위의 사진을 그대로 쓴다. */
    photoTall: photoSchema.nullable(),
    /** 찍는 것. 문의에서 고르는 답으로도 쓴다. */
    services: z
      .array(z.object({ title: line(16), body: line(120) }))
      .min(1, '찍는 것을 하나 이상 적어 주세요.')
      .max(8)
      .refine((list) => unique(list.map(({ title }) => title)), '같은 이름이 두 번 있어요.'),
    /** 전시, 출판, 함께한 곳. 줄이 없는 묶음은 화면에 나오지 않는다. */
    records: z.array(z.object({ title: line(16), lines: z.array(line(80)).max(40) })).max(6),
  }),
  /** 문의에서 하나만 고르는 답. */
  choices: z.object({ budgets: options(20), timings: options(16) }),
  contact: z.object({ title: line(40), body: line(120) }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
/** 시리즈 하나. 사진은 자르지 않고 원래 비율로 보여 준다. */
export const workSchema = z.object({
  title: line(24),
  /** 인물, 바다 마을 같은 주제. */
  field: line(12),
  summary: line(160),
  photos: z
    .array(
      z.object({
        label: line(30),
        image: photoSchema,
        /** 첫 화면에 흩어 놓을 사진. */
        home: z.boolean(),
      }),
    )
    .min(1, '사진을 한 장은 넣어 주세요.')
    .max(40),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }
export type WorkPhoto = WorkInput['photos'][number]

/** 홈, 목록, 상세의 다음 시리즈가 같은 목록을 쓴다. */
export const WORKS_PER_PAGE = 24
export const firstWorks = { page: 1, limit: WORKS_PER_PAGE }
/** 첫 화면에 흩어 놓는 사진 수. */
export const HOME_PHOTOS = 9

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 고를 수 있는 답인지는 서버가 저장된 내용과 다시 비교한다. */
export const inquirySchema = z.object({
  /** 보고 마음에 들어 한 시리즈. */
  workId: workId.nullable(),
  services: z.array(z.string().trim().min(1).max(16)).min(1, '촬영 분야를 선택해 주세요.').max(8),
  budget: z.string().trim().min(1, '예산을 선택해 주세요.').max(20),
  timing: z.string().trim().min(1, '촬영 희망 시기를 선택해 주세요.').max(16),
  /** 촬영할 곳. */
  place: optional(40),
  name: z.string().trim().min(1, '이름을 적어 주세요.').max(20, '20자까지 쓸 수 있어요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.').max(100)]),
  note: optional(1000),
  agreed: z.literal(true, '문의 양식을 이용하려면 개인정보 수집·이용에 동의해 주세요.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
