import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleData, sampleSiteApi, sampleWork } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteRepository, workRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'
import { work } from '@/services/app/api/work'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

const { content, works } = sampleData
/** 견본에 적힌 크기. 주소로 찾는다. */
const sizes = new Map(
  [
    content.about.photo,
    content.about.photoTall,
    ...works.flatMap((work) => work.photos.map(({ image }) => image)),
  ].flatMap((image) => (image ? [[image.url, image] as const] : [])),
)

/** 저장소에 올린 상태. 주소만 바뀌고 파일 이름은 그대로다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      const { width, height } = sizes.get(url)!
      const stored = `https://assets.invalid${url}`
      return [url, { url: stored, thumb: stored.replace('.webp', '-s.webp'), width, height }]
    }),
  )
const local = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''))
const start = { page: 1, limit: 3 }
const all = { page: 1, limit: 24 }

it('옮긴 뒤에도 고객 화면이 견본과 같다', async () => {
  expect(await seedSite(photos())).toEqual({ added: works.length, siteKept: false })
  expect(local(await site.find())).toEqual(await sampleSiteApi.find())
  // 순서, 쪽 나누기, 상세 주소까지 같아야 한다.
  expect(local(await work.findAll(start))).toEqual(await sampleWork.findAll(start))
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
  for (const { id } of works)
    expect(local(await work.find(id))).toEqual(await sampleWork.find(id))
})

it('다시 실행해도 주인이 고치고 지운 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, company: { ...content.company, name: '우리 스튜디오' } })
  const [{ id }, { id: gone }] = works
  const { id: _id, ...first } = (await work.find(id))!
  await workRepository.update(id, { ...first, title: '고친 제목' })
  await workRepository.remove(gone)
  await workRepository.move(id, 'down')

  expect(await seedSite(photos())).toEqual({ added: 0, siteKept: true })
  expect((await site.find())!.company.name).toBe('우리 스튜디오')
  expect((await work.find(id))!.title).toBe('고친 제목')
  expect(await work.find(gone)).toBeNull()
  expect((await work.findAll(all)).items[1].id).toBe(id)
})

it('중간에 멈춰도 다시 실행하면 빠진 것만 채운다', async () => {
  const create = workRepository.create
  let calls = 0
  const spy = vi.spyOn(workRepository, 'create').mockImplementation((...args) => {
    calls += 1
    return calls > 2 ? Promise.reject(new Error('offline')) : create(...args)
  })
  await expect(seedSite(photos())).rejects.toThrow('offline')
  spy.mockRestore()
  expect(await seedSite(photos())).toEqual({
    added: works.length - 2,
    siteKept: false,
  })
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
})

it('숨긴 시리즈는 고객 화면에 나오지 않는다', async () => {
  await seedSite(photos())
  const { id, ...first } = (await work.find(works[0].id))!
  await workRepository.update(id, { ...first, published: false })
  expect(await work.find(id)).toBeNull()
  expect((await work.findAll(all)).items.map((item) => item.id)).not.toContain(id)
  expect((await workRepository.findAll({ publishedOnly: false }, all)).total).toBe(
    works.length,
  )
})

it('새 시리즈는 맨 앞에 서고, 관리자가 앞뒤로 옮긴다', async () => {
  await seedSite(photos())
  const { id: _id, ...input } = (await work.find(works[0].id))!
  const added = await workRepository.create(input)
  const order = async () => (await work.findAll(all)).items.map((item) => item.id)
  const rest = works.map((item) => item.id)
  expect(await order()).toEqual([added, ...rest])
  await workRepository.move(added, 'up')
  expect(await order()).toEqual([added, ...rest])
  await workRepository.move(added, 'down')
  expect(await order()).toEqual([rest[0], added, ...rest.slice(1)])
  await workRepository.move(added, 'up')
  expect(await order()).toEqual([added, ...rest])
})
