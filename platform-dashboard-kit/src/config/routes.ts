/** Base path for embedding the kit in a Next.js site (no trailing slash). */
export const KIT_BASE_PATH =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PLATFORM_BASE_PATH) || "/platform"

function path(segment: string) {
  return `${KIT_BASE_PATH}${segment}`
}

export const ROUTES = {
  DASHBOARD: path("/dashboard"),
  DASHBOARD_SUBMISSIONS: path("/dashboard/submissions"),
  DASHBOARD_SESSIONS: path("/dashboard/sessions"),
  DASHBOARD_PAYMENTS: path("/dashboard/payments"),
  /** Preview-only — not linked in demo kit */
  DD_INTELLIGENCE: path("/dd"),
  ADMIN_PROFILES_NEW: path("/admin/profiles/new"),
  ADMIN_PROGRAMS: path("/admin/programs"),
} as const
