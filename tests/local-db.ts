import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import { migrate } from 'drizzle-orm/libsql/migrator'
import type { Database } from '@/server/db'
import * as schema from '@/server/db/schema'

/** 실제 마이그레이션을 적용한 임시 DB. 운영 DB에는 닿지 않는다. */
export async function openLocalDb() {
  const dir = mkdtempSync(join(tmpdir(), 'site-test-'))
  const client = createClient({ url: `file:${join(dir, 'db.sqlite')}` })
  const db = drizzle(client, { schema })
  await migrate(db, { migrationsFolder: './migrations' })
  return {
    db: db as unknown as Database,
    close() {
      client.close()
      rmSync(dir, { recursive: true, force: true })
    },
  }
}
