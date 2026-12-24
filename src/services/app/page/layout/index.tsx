import { connection } from 'next/server'
import { AppLayoutClient } from './client'

/** 고객 로그인은 없다. 내용은 요청할 때 읽어 첫 HTML 에 담는다. */
export async function AppLayout({ children }: { children: React.ReactNode }) {
  await connection()
  return <AppLayoutClient>{children}</AppLayoutClient>
}
