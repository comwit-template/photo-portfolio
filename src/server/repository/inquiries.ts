import 'server-only'
import { and, count, desc, eq, gte } from 'drizzle-orm'
import type { ImageAsset } from '@/lib/image'
import type { InquiryInput, InquiryStatus } from '@/lib/site'
import { getDb } from '@/server/db'
import { inquiries } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Inquiry = typeof inquiries.$inferSelect

async function findAll(
  filter: { status: InquiryStatus | null },
  { page, limit }: PageRequest,
): Promise<Pageable<Inquiry>> {
  const db = await getDb()
  const where = filter.status ? eq(inquiries.status, filter.status) : undefined
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(inquiries)
      .where(where)
      .orderBy(desc(inquiries.createdAt), desc(inquiries.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(inquiries).where(where),
  ])
  return toPage(items, total, { page, limit })
}

async function findById(id: string): Promise<Inquiry | null> {
  const db = await getDb()
  const [inquiry] = await db.select().from(inquiries).where(eq(inquiries.id, id))
  return inquiry ?? null
}

async function countByStatus(): Promise<Record<InquiryStatus, number>> {
  const db = await getDb()
  const rows = await db
    .select({ status: inquiries.status, total: count() })
    .from(inquiries)
    .groupBy(inquiries.status)
  return {
    new: 0,
    talking: 0,
    done: 0,
    ...Object.fromEntries(rows.map(({ status, total }) => [status, total])),
  }
}

/** 장난 문의를 막을 때 센다. phone 이 없으면 전체를 센다. */
async function countSince(since: Date, phone?: string): Promise<number> {
  const db = await getDb()
  const [{ total }] = await db
    .select({ total: count() })
    .from(inquiries)
    .where(
      and(gte(inquiries.createdAt, since), phone ? eq(inquiries.phone, phone) : undefined),
    )
  return total
}

async function create(
  { agreed: _agreed, ...input }: InquiryInput,
  workTitle: string | null,
): Promise<string> {
  const db = await getDb()
  const now = new Date()
  const id = uuid()
  await db.insert(inquiries).values({
    ...input,
    workTitle,
    id,
    photos: [],
    status: 'new',
    consentedAt: now,
    createdAt: now,
    updatedAt: now,
  })
  return id
}

async function setPhotos(id: string, photos: ImageAsset[]): Promise<void> {
  const db = await getDb()
  await db.update(inquiries).set({ photos, updatedAt: new Date() }).where(eq(inquiries.id, id))
}

async function setStatus(id: string, status: InquiryStatus): Promise<void> {
  const db = await getDb()
  await db.update(inquiries).set({ status, updatedAt: new Date() }).where(eq(inquiries.id, id))
}

/** 개인정보라서 표시만 숨기지 않고 행을 지운다. */
async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(inquiries).where(eq(inquiries.id, id))
}

export const inquiryRepository = {
  findAll,
  findById,
  countByStatus,
  countSince,
  create,
  setPhotos,
  setStatus,
  remove,
}
