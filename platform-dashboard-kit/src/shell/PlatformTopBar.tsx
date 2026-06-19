"use client"

import { Bell, Moon, Plus, Sun } from "lucide-react"
import { SearchBar } from "@platform-kit/components/SearchBar"
import { Button } from "@platform-kit/ui/button"

interface PlatformTopBarProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function PlatformTopBar({ isDark, onToggleTheme }: PlatformTopBarProps) {
  return (
    <div className="flex h-[60px] shrink-0 items-center gap-4 border-b border-border-header bg-surface-header px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.026)]">
      <div className="flex min-w-0 flex-1 justify-center">
        <SearchBar
          containerClassName="w-full max-w-[480px]"
          placeholder="Search startups, tasks, cohorts..."
          aria-label="Search startups, tasks, and cohorts"
        />
      </div>

      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="icon" disabled aria-disabled aria-label="Filters">
          <span className="sr-only">Filters</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun size={16} strokeWidth={1.5} className="text-secondary-foreground" />
          ) : (
            <Moon size={16} strokeWidth={1.5} className="text-secondary-foreground" />
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Notifications"
          className="relative"
          disabled
          aria-disabled
        >
          <Bell size={16} strokeWidth={1.5} className="text-secondary-foreground" />
          <span className="absolute right-[7px] top-[7px] h-[6px] w-[6px] rounded-[2px] bg-error" />
        </Button>

        <Button type="button" variant="ink" disabled aria-disabled>
          <Plus size={16} strokeWidth={1.5} />
          New
        </Button>
      </div>
    </div>
  )
}
