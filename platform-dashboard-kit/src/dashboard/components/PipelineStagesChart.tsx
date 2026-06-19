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
import type { PipelineStageCount } from "@platform-kit/dashboard/types"

interface PipelineStagesChartProps {
  data: PipelineStageCount[]
  isLoading?: boolean
}

export function PipelineStagesChart({ data, isLoading }: PipelineStagesChartProps) {
  return (
    <DashboardChartCard
      title="Pipeline stages"
      description="Open-call applicants progressing through selection, interviews, and diligence"
      isLoading={isLoading}
    >
      <div className="h-[260px]">
        <ChartResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 8, left: 4, bottom: 0 }}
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
              dataKey="stage"
              width={132}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip contentStyle={dashboardChartTooltipStyle} />
            <Bar dataKey="count" fill="var(--chart-1)" radius={[0, 2, 2, 0]} maxBarSize={18} />
          </BarChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
