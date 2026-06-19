import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardInsetContent,
  CardMetricTrend,
  CardSummary,
} from "@platform-kit/ui/card"
import {
  mainDashboardSparklines,
  submissionsDashboardSparklines,
} from "@platform-kit/dashboard/data/dashboardSparklines"

const mainSpark = mainDashboardSparklines
const submissionSpark = submissionsDashboardSparklines

interface PipelineIntakeMetricRowProps {
  applications: number
  pendingReview: number
  approvedCount: number
}

interface PipelineSparklineTileProps {
  label: string
  value: string | number
  trend: { direction: "up" | "down"; label: string }
  data: readonly { value: number }[]
  primary?: boolean
}

function PipelineSparklineTile({ label, value, trend, data, primary }: PipelineSparklineTileProps) {
  return (
    <CardSummary fill header={<CardHeader title={label} />}>
      <CardInsetContent className="flex min-h-[88px] flex-col pt-2 pb-3">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-[18px] font-medium text-foreground">{value}</span>
          <CardMetricTrend direction={trend.direction} label={trend.label} />
        </div>
        <div className="mt-auto min-h-[36px] min-w-0 pt-2">
          <CardMetricSparkline
            data={[...data]}
            colorVariant={sparklineColorForMetric(label, { primary })}
          />
        </div>
      </CardInsetContent>
    </CardSummary>
  )
}

export function PipelineIntakeMetricRow({
  applications,
  pendingReview,
  approvedCount,
}: PipelineIntakeMetricRowProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      <PipelineSparklineTile
        label="Open call applications"
        value={applications}
        trend={{ direction: "up", label: "5.1%" }}
        data={mainSpark.applications}
        primary
      />
      <PipelineSparklineTile
        label="Pending review"
        value={pendingReview}
        trend={{ direction: "down", label: "6.5%" }}
        data={mainSpark.pendingSubmissions}
      />
      <PipelineSparklineTile
        label="Approved"
        value={approvedCount}
        trend={{ direction: "up", label: "2.6%" }}
        data={submissionSpark.approved}
      />
    </div>
  )
}
