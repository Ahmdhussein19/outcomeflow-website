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
import type { MonthlyCount } from "@platform-kit/dashboard/types"

interface SessionsByMonthChartProps {
  data: MonthlyCount[]
  isLoading?: boolean
}

export function SessionsByMonthChart({ data, isLoading }: SessionsByMonthChartProps) {
  return (
    <DashboardChartCard
      title="Sessions by month"
      description="Completed and scheduled sessions — Jul 25 to Apr 26"
      isLoading={isLoading}
    >
      <div className="h-[200px]">
        <ChartResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              allowDecimals={false}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip contentStyle={dashboardChartTooltipStyle} />
            <Bar dataKey="count" fill="var(--chart-1)" radius={[2, 2, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
