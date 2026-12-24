'use client'

import type { SiteContent } from '@/lib/site'
import { useSite } from '@/services/app/state/site'

/** 정보와 화면 문구. 비어 있는 경우는 서비스 레이아웃이 먼저 막는다. */
export function useContent(): SiteContent {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  return site.content.data!
}
