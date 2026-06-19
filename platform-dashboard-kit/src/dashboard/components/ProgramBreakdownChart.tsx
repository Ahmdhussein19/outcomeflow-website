import {
  Bar,
  BarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { ChartResponsiveContainer } from "@platform-kit/ui/chart-responsive-container"
import {
  DashboardChartCard,
  dashboardChartAxisTick,
  dashboardChartTooltipStyle,
} from "@platform-kit/dashboard/components/DashboardChartCard"
import type { ProgramCount } from "@platform-kit/dashboard/types"
import { cn } from "@platform-kit/lib/utils"

interface ProgramBreakdownChartProps {
  data: ProgramCount[]
  title: string
  description?: string
  dataKey?: string
  fill?: string
  isLoading?: boolean
  /** Stretch chart card to match adjacent grid height. */
  fillHeight?: boolean
}

export function ProgramBreakdownChart({
  data,
  title,
  description,
  dataKey = "count",
  fill = "var(--chart-2)",
  isLoading,
  fillHeight = false,
}: ProgramBreakdownChartProps) {
  return (
    <DashboardChartCard
      title={title}
      description={description}
      isLoading={isLoading}
      fill={fillHeight}
    >
      <div className={cn(fillHeight ? "min-h-[200px] flex-1" : "h-[200px]")}>
        <ChartResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="program"
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip contentStyle={dashboardChartTooltipStyle} />
            <Bar dataKey={dataKey} fill={fill} radius={[2, 2, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
