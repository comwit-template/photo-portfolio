import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const { choices, about } = sampleData.content
const { works } = sampleData
const [first, second, third, fourth] = works
/** 스토리에서 여는 첫 문의. */
export const FIRST_NAME = '김하늘'

// 이름과 연락처는 모두 지어낸 자리표시다.
const row = (
  id: string,
  status: InquiryStatus,
  [name, place]: [string, string],
  [services, budget, timing]: [number[], number, number],
  [createdLabel, createdAtLabel]: [string, string],
  more: Partial<InquiryItem> = {},
): InquiryItem => ({
  id, status, name, place, createdLabel, createdAtLabel,
  services: services.map((at) => (about.services[at] ?? about.services[0]).title),
  budget: choices.budgets[budget] ?? choices.budgets[0],
  timing: choices.timings[timing] ?? choices.timings[0],
  phone: '010-0000-0000', email: 'name@example.com', note: '', workTitle: null, photos: [], ...more,
})
const samples = (): InquiryItem[] => [
  row('1', 'new', [FIRST_NAME, '통영, 작업실'], [[0, 3], 2, 1], ['12분 전', '2026. 12. 24. 10:18'], {
    workTitle: fourth.title,
    photos: [fourth.photos[2].image, first.photos[0].image],
    note: '나전 일을 하시는 어머니의 작업실을 찍고 싶어요. 손과 얼굴을 함께 담은 사진 열 장쯤 필요하고, 작은 책으로 묶을 생각이에요.',
  }),
  row('2', 'new', ['이도윤', '서울'], [[0], 1, 0], ['2시간 전', '2026. 12. 24. 08:31'], { email: '', workTitle: first.title }),
  row('3', 'new', ['박서진', '군산'], [[1], 2, 2], ['어제', '2026. 12. 23. 19:02'], { workTitle: third.title }),
  row('4', 'talking', ['최유나', '미정'], [[2, 4], 3, 1], ['어제', '2026. 12. 23. 11:40'], {
    workTitle: works[4].title,
    photos: [works[4].photos[0].image],
  }),
  row('5', 'talking', ['정민재', '양양'], [[4], 3, 2], ['3일 전', '2026. 12. 21. 15:27'], { workTitle: second.title }),
  row('6', 'done', ['강예린', '파주'], [[3], 1, 0], ['1주 전', '2026. 12. 16. 14:05'], { workTitle: fourth.title }),
  row('7', 'done', ['윤태호', '서울'], [[0, 1], 4, 3], ['2주 전', '2026. 12. 9. 09:52']),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
