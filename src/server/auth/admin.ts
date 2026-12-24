import 'server-only'

import { betterAuth, type BetterAuthOptions } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { admin } from "better-auth/plugins/admin"
import { connection } from "next/server"
import { cache } from "react"
import { INTERNAL_ADMIN_AUTH_BASE_PATH } from "@/lib/admin-routes"
import { sampleSite } from "@/lib/site-mode"
import { ActionError } from "@/lib/utils/action-error"
import { getDb } from "@/server/db"
import {
  adminAuthUser,
  adminAuthSession,
  adminAuthAccount,
  adminAuthVerification,
} from "@/server/db/schema"
import { config, requireServerConfig } from "@/server/config"

async function createAuth() {
  // betterAuth() calls Math.random(); with cacheComponents it must run at
  // request time, so opt out of prerendering before creating the instance.
  await connection()
  return createAdminAuthForProvisioning()
}

/** `pnpm admin:create` 전용. 라우트나 서버 액션으로 열지 않는다. */
export async function createAdminAuthForProvisioning() {
  const db = await getDb()

  const authOptions = {
    secret: requireServerConfig("ADMIN_AUTH_SECRET"),
    basePath: INTERNAL_ADMIN_AUTH_BASE_PATH,
    baseURL: {
      // 요청이 없는 계정 만들기 명령에서만 쓰인다. 평소에는 요청의 주소를 따른다.
      fallback: config.SITE_URL ?? "http://localhost:3000",
      allowedHosts: ["*"],
      protocol: config.NODE_ENV === "development" ? "auto" : "https",
    },
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema: {
        user: adminAuthUser,
        session: adminAuthSession,
        account: adminAuthAccount,
        verification: adminAuthVerification,
      },
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
    },
    plugins: [
      admin({
        defaultRole: "admin",
        adminRoles: ["admin"],
      }),
    ],
    account: {
      skipStateCookieCheck: true,
    },
    advanced: {
      cookiePrefix: "admin",
      useSecureCookies: true,
      defaultCookieAttributes: {
        sameSite: "None",
      },
    },
    trustedOrigins: ["*"],
  } satisfies BetterAuthOptions

  return betterAuth(authOptions)
}

export const getAdminAuth = cache(createAuth)

export const getAdminServerSession = cache(async () => {
  // 빌드 때 미리 그리면 한글 관리자 주소로 넘기다 실패한다. 언제나 요청할 때 판단한다.
  await connection()
  // 견본에는 DB가 없으므로 관리자를 열지 않는다. 로그인 화면이 연결 방법을 안내한다.
  if (sampleSite) return null
  const auth = await getAdminAuth()
  return auth.api.getSession({
    headers: await import('next/headers').then(m => m.headers()),
  })
})

/** 관리자 API는 모두 이 검사를 먼저 통과한다. */
export async function requireAdmin() {
  const session = await getAdminServerSession()
  if (!session?.user || session.user.role !== "admin" || session.user.banned)
    throw new ActionError("관리자 로그인이 필요합니다.")
  return session.user
}
