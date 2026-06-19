"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { dashboardSubNavTabs } from "@platform-kit/shell/demo-navigation"
import { cn } from "@platform-kit/lib/utils"

function tabIsActive(pathname: string, href: string, exact: boolean) {
  if (exact) {
    return pathname === href
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function PlatformSubNav({
  pathnameOverride,
  preview = false,
}: {
  pathnameOverride?: string
  /** Render tabs without navigation — for embedded marketing previews. */
  preview?: boolean
} = {}) {
  const currentPathname = usePathname()
  const pathname = pathnameOverride ?? currentPathname

  return (
    <nav
      className="flex h-10 shrink-0 items-center gap-6 overflow-x-auto border-b border-border-header bg-background px-5"
      aria-label="Dashboard sections"
    >
      {dashboardSubNavTabs.map((tab) => {
        const active = tabIsActive(pathname, tab.href, tab.exact)
        const className = cn(
          "flex h-10 shrink-0 items-center border-b-2 text-body-sm transition-colors",
          active
            ? "border-foreground font-semibold text-foreground"
            : "border-transparent text-foreground/60 hover:text-foreground",
        )

        if (preview) {
          return (
            <span
              key={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(className, !active && "cursor-default opacity-80")}
            >
              {tab.label}
            </span>
          )
        }

        return (
          <Link key={tab.href} href={tab.href} className={className}>
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
