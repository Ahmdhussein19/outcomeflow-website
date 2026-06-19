import type { ReactNode } from "react"
import { CardHeader, CardInsetContent, CardSummary } from "@platform-kit/ui/card"
import { Skeleton } from "@platform-kit/ui/skeleton"
import { cn } from "@platform-kit/lib/utils"

interface DashboardChartCardProps {
  title: string
  description?: string
  isLoading?: boolean
  /** Stretch to fill a grid/flex parent — chart area grows with available height. */
  fill?: boolean
  className?: string
  children: ReactNode
}

export function DashboardChartCard({
  title,
  description,
  isLoading = false,
  fill = false,
  className,
  children,
}: DashboardChartCardProps) {
  return (
    <CardSummary fill={fill} className={cn(fill && "h-full w-full", className)} header={<CardHeader title={title} />}>
      <CardInsetContent className={cn(fill && "min-h-0 flex-1")}>
        {description ? (
          <p className="mb-3 shrink-0 font-mono text-[11px] text-muted-foreground">{description}</p>
        ) : null}
        {isLoading ? (
          <Skeleton className={cn("w-full rounded-xs", fill ? "min-h-[200px] flex-1" : "h-[200px]")} />
        ) : (
          <div className={cn(fill && "flex min-h-0 flex-1 flex-col")}>{children}</div>
        )}
      </CardInsetContent>
    </CardSummary>
  )
}

export const dashboardChartTooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  fontSize: 12,
} as const

export const dashboardChartAxisTick = {
  fontSize: 10,
  fill: "var(--muted-foreground)",
} as const
