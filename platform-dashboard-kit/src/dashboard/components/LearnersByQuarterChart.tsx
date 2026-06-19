import {
  CartesianGrid,
  Line,
  LineChart,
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
import type { QuarterLearners } from "@platform-kit/dashboard/types"

interface LearnersByQuarterChartProps {
  data: QuarterLearners[]
  title?: string
  description?: string
  isLoading?: boolean
}

export function LearnersByQuarterChart({
  data,
  title = "Learners by quarter",
  description = "Approved learner indicators across all programs",
  isLoading,
}: LearnersByQuarterChartProps) {
  return (
    <DashboardChartCard title={title} description={description} isLoading={isLoading}>
      <div className="h-[200px]">
        <ChartResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="quarter"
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
            <Line
              type="linear"
              dataKey="learners"
              stroke="var(--chart-2)"
              strokeWidth={1.5}
              dot={{ r: 3, fill: "var(--chart-2)" }}
              isAnimationActive={false}
            />
          </LineChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
