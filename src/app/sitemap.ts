import { WORKS_PER_PAGE } from '@/lib/site'
import type { MetadataRoute } from 'next'
import { connection } from 'next/server'
import { config } from '@/server/config'
import { workApi } from '@/services/app/state/source'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection()
  const base = config.SITE_URL
  if (!base) return []
  const paths = ['/', '/series', '/about', '/contact']
  for (let page = 1; ; page++) {
    const works = await workApi.findAll({ page, limit: WORKS_PER_PAGE })
    paths.push(...works.items.map((work) => `/series/${work.id}`))
    if (page >= works.totalPages) break
  }
  return paths.map((path) => ({ url: new URL(path, base).href }))
}
