import 'server-only'
import { and, asc, count, desc, eq, gt, isNull, lt, min, or } from 'drizzle-orm'
import type { WorkInput } from '@/lib/site'
import { getDb } from '@/server/db'
import { works } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Work = typeof works.$inferSelect

/** 관리자가 정한 순서. 고객 화면은 공개한 것만 본다. */
async function findAll(
  filter: { publishedOnly: boolean },
  { page, limit }: PageRequest,
): Promise<Pageable<Work>> {
  const db = await getDb()
  const where = and(
    isNull(works.deletedAt),
    filter.publishedOnly ? eq(works.published, true) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(works)
      .where(where)
      .orderBy(asc(works.position), asc(works.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(works).where(where),
  ])
  return toPage(items, total, { page, limit })
}

async function findById(id: string): Promise<Work | null> {
  const db = await getDb()
  const [work] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
  return work ?? null
}

/** 견본을 옮길 때 쓴다. 관리자가 지운 시리즈도 이미 있던 것으로 본다. */
async function exists(id: string): Promise<boolean> {
  const db = await getDb()
  const rows = await db.select({ id: works.id }).from(works).where(eq(works.id, id))
  return rows.length > 0
}

/** 자리를 정하지 않으면 맨 앞에 넣는다. */
async function create(input: WorkInput, id = uuid(), position?: number): Promise<string> {
  const db = await getDb()
  const now = new Date()
  let place = position
  if (place === undefined) {
    const [{ first }] = await db
      .select({ first: min(works.position) })
      .from(works)
      .where(isNull(works.deletedAt))
    place = (first ?? 1) - 1
  }
  await db.insert(works).values({ ...input, id, position: place, createdAt: now, updatedAt: now })
  return id
}

async function update(id: string, input: WorkInput): Promise<void> {
  const db = await getDb()
  await db
    .update(works)
    .set({ ...input, updatedAt: new Date() })
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
}

/** 바로 앞이나 뒤의 시리즈와 자리를 바꾼다. 끝에 있으면 그대로 둔다. */
async function move(id: string, to: 'up' | 'down'): Promise<void> {
  const work = await findById(id)
  if (!work) return
  const db = await getDb()
  const [past, order] = to === 'up' ? [lt, desc] : [gt, asc]
  const [other] = await db
    .select({ id: works.id, position: works.position })
    .from(works)
    .where(
      and(
        isNull(works.deletedAt),
        or(
          past(works.position, work.position),
          and(eq(works.position, work.position), past(works.id, work.id)),
        ),
      ),
    )
    .orderBy(order(works.position), order(works.id))
    .limit(1)
  if (!other) return
  // 두 관리자가 동시에 눌러 자리가 같아졌으면 한 칸 벌린다.
  const step = other.position === work.position ? (to === 'up' ? -1 : 1) : 0
  await db.batch([
    db.update(works).set({ position: other.position + step }).where(eq(works.id, id)),
    db.update(works).set({ position: work.position }).where(eq(works.id, other.id)),
  ])
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(works).set({ deletedAt: new Date() }).where(eq(works.id, id))
}

export const workRepository = { findAll, findById, exists, create, update, move, remove }
