"use client"

import { useEffect, useState, type ReactNode } from "react"
import { PlatformSidebar } from "@platform-kit/shell/PlatformSidebar"
import { PlatformTopBar } from "@platform-kit/shell/PlatformTopBar"
import { TooltipProvider } from "@platform-kit/ui/tooltip"
import { cn } from "@platform-kit/lib/utils"

interface PlatformShellProps {
  children: ReactNode
  className?: string
  defaultDark?: boolean
  /** When true, do not toggle `dark` on documentElement — use for embedded previews. */
  isolateTheme?: boolean
  pathnameOverride?: string
  /** Disable sidebar/sub-nav navigation — for embedded marketing previews. */
  preview?: boolean
}

export function PlatformShell({
  children,
  className,
  defaultDark = true,
  isolateTheme = false,
  pathnameOverride,
  preview = false,
}: PlatformShellProps) {
  const [isDark, setIsDark] = useState(defaultDark)

  useEffect(() => {
    if (isolateTheme) return

    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [isDark, isolateTheme])

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex h-full bg-background text-foreground",
          preview ? "min-h-0" : "min-h-[720px]",
          isolateTheme && isDark && "dark",
          className,
        )}
      >
        <PlatformSidebar pathnameOverride={pathnameOverride} preview={preview} />
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <PlatformTopBar isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />
          {children}
        </div>
      </div>
    </TooltipProvider>
  )
}
