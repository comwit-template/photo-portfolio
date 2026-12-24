import 'server-only'
import { eq } from 'drizzle-orm'
import type { SiteContent } from '@/lib/site'
import { getDb } from '@/server/db'
import { siteProfile } from '@/server/db/schema'

const MAIN = 'main'

/** 이름, 연락처와 화면 문구. 아직 옮기지 않았으면 null. */
async function find(): Promise<SiteContent | null> {
  const db = await getDb()
  const [row] = await db.select().from(siteProfile).where(eq(siteProfile.id, MAIN))
  if (!row) return null
  const { name, email, phone, instagram, area, owner, businessNumber, address, page } = row
  return { company: { name, email, phone, instagram, area, owner, businessNumber, address }, ...page }
}

async function save({ company, ...page }: SiteContent): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const values = { ...company, page, updatedAt: now }
  await db
    .insert(siteProfile)
    .values({ id: MAIN, createdAt: now, ...values })
    .onConflictDoUpdate({ target: siteProfile.id, set: values })
}

export const siteRepository = { find, save }
