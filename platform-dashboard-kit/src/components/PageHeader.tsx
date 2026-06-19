import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@platform-kit/lib/utils"

export interface PageHeaderProps {
  icon: LucideIcon
  title: string
  subtitle?: ReactNode
  action?: ReactNode
  className?: string
}

export function PageHeader({
  icon: Icon,
  title,
  action,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border-icon bg-surface-icon">
          <Icon size={16} strokeWidth={1.5} className="text-foreground/30" />
        </div>
        <h1 className="min-w-0 text-title-md font-medium text-foreground">{title}</h1>
      </div>
      {action}
    </header>
  )
}
