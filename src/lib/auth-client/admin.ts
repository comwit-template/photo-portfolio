"use client"

import { createAuthClient } from "better-auth/react"
import { ADMIN_AUTH_BASE_PATH } from "@/lib/admin-routes"

export const adminAuth = createAuthClient({ basePath: ADMIN_AUTH_BASE_PATH })
