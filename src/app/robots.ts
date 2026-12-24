import type { MetadataRoute } from 'next'
import { config } from '@/server/config'

export default function robots(): MetadataRoute.Robots {
  return {
    // 관리자 주소는 여기 적지 않는다. 적으면 오히려 알려 주게 된다. 관리자 화면은 스스로 noindex 다.
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    ...(config.SITE_URL ? { sitemap: new URL('/sitemap.xml', config.SITE_URL).href } : {}),
  }
}
