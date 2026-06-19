"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BrandMark } from "@platform-kit/shell/BrandMark"
import { demoNavigation } from "@platform-kit/shell/demo-navigation"
import { cn } from "@platform-kit/lib/utils"

function isActive(pathname: string, itemPath: string) {
  if (itemPath.endsWith("/dashboard")) {
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
  }
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
}

export function PlatformSidebar({
  pathnameOverride,
  preview = false,
}: {
  pathnameOverride?: string
  preview?: boolean
} = {}) {
  const currentPathname = usePathname()
  const pathname = pathnameOverride ?? currentPathname

  return (
    <aside className="flex h-full w-[244px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar shadow-[inset_0_1px_0_rgba(255,255,255,0.026)]">
      <div className="p-3">
        <div className="flex items-center gap-2 rounded-sm bg-sidebar-accent p-3">
          <BrandMark size="sm" />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold text-sidebar-foreground">Outcomeflow</span>
            <span className="truncate text-xs text-sidebar-foreground/60">Demo workspace</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-3">
        {demoNavigation.map((section) => (
          <div key={section.label} className="mt-3 first:mt-0">
            <p className="px-2 py-1.5 font-mono text-[12px] text-muted-foreground">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = item.interactive && isActive(pathname, item.path)
                const Icon = item.icon

                if (item.interactive && !preview) {
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className={cn(
                          "flex h-8 items-center gap-2 rounded-sm px-2 text-body-sm transition-colors",
                          active
                            ? "bg-ink-soft font-semibold text-background"
                            : "text-sidebar-foreground/60 hover:bg-surface-button hover:text-sidebar-foreground"
                        )}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.5}
                          className={active ? "text-background" : "text-sidebar-foreground/30"}
                        />
                        {item.label}
                      </Link>
                    </li>
                  )
                }

                if (item.interactive && preview) {
                  return (
                    <li key={item.path}>
                      <span
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex h-8 items-center gap-2 rounded-sm px-2 text-body-sm",
                          active
                            ? "bg-ink-soft font-semibold text-background"
                            : "text-sidebar-foreground/60"
                        )}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.5}
                          className={active ? "text-background" : "text-sidebar-foreground/30"}
                        />
                        {item.label}
                      </span>
                    </li>
                  )
                }

                return (
                  <li key={item.path}>
                    <span
                      aria-disabled
                      className="flex h-8 cursor-not-allowed items-center gap-2 rounded-sm px-2 text-body-sm text-sidebar-foreground/30 opacity-50"
                    >
                      <Icon size={16} strokeWidth={1.5} className="text-sidebar-foreground/20" />
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2 rounded-sm bg-sidebar-accent p-3">
          <div className="flex size-8 items-center justify-center rounded-sm bg-surface-icon text-caption text-muted-foreground">
            AH
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium text-sidebar-foreground">Alex Harper</span>
            <span className="truncate text-xs text-sidebar-foreground/60">admin@demo.io</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
