import type { ReactNode } from "react"
import { cn } from "@platform-kit/lib/utils"

interface DashboardSectionProps {
  title: string
  children: ReactNode
  className?: string
}

/** Section label + content stack — spacing only, no dividers (design system). */
export function DashboardSection({ title, children, className }: DashboardSectionProps) {
  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <h2 className="font-mono text-[12px] font-medium text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}
