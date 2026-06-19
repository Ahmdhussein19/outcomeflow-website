import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
import { cn } from "@platform-kit/lib/utils"

interface PaymentVolumeChartProps {
  data: Array<{ month: string; program: number; trainer: number }>
  isLoading?: boolean
  /** Stretch chart card to match adjacent grid height. */
  fillHeight?: boolean
}

const PROGRAM_BAR_COLOR = "var(--chart-1)"
const TRAINER_BAR_COLOR = "var(--chart-3)"

function PaymentVolumeLegend() {
  const items = [
    { label: "Program", color: PROGRAM_BAR_COLOR },
    { label: "Trainer", color: TRAINER_BAR_COLOR },
  ]

  return (
    <ul className="flex justify-center gap-4 pt-0.5">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
        >
          <span
            className="size-2 shrink-0 rounded-xs"
            style={{ backgroundColor: item.color }}
            aria-hidden
          />
          {item.label}
        </li>
      ))}
    </ul>
  )
}

export function PaymentVolumeChart({ data, isLoading, fillHeight = false }: PaymentVolumeChartProps) {
  return (
    <DashboardChartCard
      title="Payment volume"
      description="Program and trainer disbursements — last 6 months"
      isLoading={isLoading}
      fill={fillHeight}
    >
      <div className={cn(fillHeight ? "min-h-[220px] flex-1" : "h-[220px]")}>
        <ChartResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 4, right: 8, left: -12, bottom: 4 }}
            barGap={2}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="program"
              allowDecimals={false}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <YAxis
              yAxisId="trainer"
              orientation="right"
              allowDecimals={false}
              tick={dashboardChartAxisTick}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={dashboardChartTooltipStyle}
              formatter={(value, name) => [
                new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                }).format(Number(value)),
                name === "program" ? "Program" : "Trainer",
              ]}
            />
            <Legend content={<PaymentVolumeLegend />} />
            <Bar
              yAxisId="program"
              dataKey="program"
              name="Program"
              fill={PROGRAM_BAR_COLOR}
              radius={[2, 2, 0, 0]}
              maxBarSize={20}
            />
            <Bar
              yAxisId="trainer"
              dataKey="trainer"
              name="Trainer"
              fill={TRAINER_BAR_COLOR}
              radius={[2, 2, 0, 0]}
              maxBarSize={20}
            />
          </BarChart>
        </ChartResponsiveContainer>
      </div>
    </DashboardChartCard>
  )
}
