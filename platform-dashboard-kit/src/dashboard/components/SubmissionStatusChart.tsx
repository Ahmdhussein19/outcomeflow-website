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
import type { StatusCount } from "@platform-kit/dashboard/types"

interface SubmissionStatusChartProps {
  data: StatusCount[]
  title?: string
  description?: string
  isLoading?: boolean
}

function formatStatusLabel(status: string) {
  return status.replace(/_/g, " ")
}

export function SubmissionStatusChart({
  data,
  title = "Submission status",
  description = "Current quarter reporting pipeline",
  isLoading,
}: SubmissionStatusChartProps) {
  const chartData = data.map((item) => ({
    ...item,
    label: formatStatusLabel(item.status),
  }))

  return (
    <DashboardChartCard title={title} description={description} isLoading={isLoading}>
      <div className="h-[200px]">
        <ChartResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={false} />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              type="category"
              dataKey="label"
              width={90}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip contentStyle={dashboardChartTooltipStyle} />
            <Bar dataKey="count" fill="var(--chart-3)" radius={[0, 2, 2, 0]} maxBarSize={20} />
          </BarChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
