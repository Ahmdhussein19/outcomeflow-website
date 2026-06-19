import { FolderOpen, Users } from "lucide-react"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardInsetContent,
  CardMetricCard,
  CardMetricCell,
  CardMetricInfo,
  CardSummary,
} from "@platform-kit/ui/card"
import { ProgramBreakdownChart } from "@platform-kit/dashboard/components/ProgramBreakdownChart"
import { formatDashboardCurrency } from "@platform-kit/dashboard/data/mockDashboardData"
import { mainDashboardSparklines } from "@platform-kit/dashboard/data/dashboardSparklines"
import type { ProgramCount, TenantProgramSummary } from "@platform-kit/dashboard/types"
import { StatusBadge } from "@platform-kit/badges/StatusBadge"

const spark = mainDashboardSparklines

interface DashboardTenantProgramsPanelProps {
  totalPrograms: number
  totalCohorts: number
  totalStartups: number
  totalTrainers: number
  programs: TenantProgramSummary[]
  startupsByProgram: ProgramCount[]
}

function TenantProgramCard({ program }: { program: TenantProgramSummary }) {
  return (
    <CardSummary
      fill
      header={
        <CardHeader>
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
            <span className="truncate text-body-sm text-muted-foreground">{program.program_name}</span>
            <StatusBadge value={program.status} />
          </div>
        </CardHeader>
      }
    >
      <CardInsetContent className="grid grid-cols-2 gap-x-3 gap-y-2 pt-2 pb-3">
        <div>
          <p className="font-mono text-[10px] text-muted-foreground">Revenue (YTD)</p>
          <p className="font-mono text-[15px] font-medium text-foreground">
            {formatDashboardCurrency(program.revenue_ytd)}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground">Disbursements</p>
          <p className="font-mono text-[15px] font-medium text-foreground">
            {formatDashboardCurrency(program.disbursements_ytd)}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground">Jobs supported</p>
          <p className="font-mono text-[15px] font-medium text-foreground">
            {program.jobs_supported.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground">Grant utilization</p>
          <p className="font-mono text-[15px] font-medium text-foreground">
            {program.grant_utilization_pct}%
          </p>
        </div>
        <div className="col-span-2 pt-1">
          <p className="font-mono text-[10px] text-muted-foreground">Fund cycle</p>
          <p className="font-mono text-[11px] text-foreground/70">{program.fund_cycle}</p>
        </div>
      </CardInsetContent>
    </CardSummary>
  )
}

export function DashboardTenantProgramsPanel({
  totalPrograms,
  totalCohorts,
  totalStartups,
  totalTrainers,
  programs,
  startupsByProgram,
}: DashboardTenantProgramsPanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 lg:grid-cols-2">
        <CardMetricCard header={<CardHeader icon={FolderOpen} title="Programs" />}>
          <CardMetricCell
            label="Active programs"
            info={<CardMetricInfo label="Programs with at least one active or planned cohort." />}
            value={totalPrograms}
            trend={{ direction: "up", label: "1 new" }}
            chart={<CardMetricSparkline data={[...spark.activePrograms]} />}
          />
          <CardMetricCell
            label="Active cohorts"
            info={<CardMetricInfo label="Cohorts currently accepting startups or reporting." />}
            value={totalCohorts}
            trend={{ direction: "up", label: "2" }}
            chart={<CardMetricSparkline data={[...spark.activeCohorts]} colorVariant={sparklineColorForMetric("Active cohorts")} />}
          />
        </CardMetricCard>

        <CardMetricCard header={<CardHeader icon={Users} title="Enrollment" />}>
          <CardMetricCell
            label="Portfolio startups"
            info={<CardMetricInfo label="Startups enrolled across all tenant programs." />}
            value={totalStartups}
            trend={{ direction: "down", label: "1 startup" }}
            chart={<CardMetricSparkline data={[...spark.programReach]} />}
          />
          <CardMetricCell
            label="Assigned trainers"
            info={<CardMetricInfo label="Trainers delivering sessions for tenant programs." />}
            value={totalTrainers}
            trend={{ direction: "up", label: "2" }}
            chart={<CardMetricSparkline data={[...spark.assignedTrainers]} colorVariant={sparklineColorForMetric("Assigned trainers")} />}
          />
        </CardMetricCard>
      </div>

      <div className="grid gap-3 xl:grid-cols-12 xl:items-stretch">
        <div className="grid grid-cols-1 gap-3 xl:col-span-5">
          {programs.map((program) => (
            <TenantProgramCard key={program.program_id} program={program} />
          ))}
        </div>

        <div className="h-full min-h-0 xl:col-span-7">
          <ProgramBreakdownChart
            data={startupsByProgram}
            title="Startups by program"
            description="Portfolio distribution across tenant programs"
            fill="var(--chart-2)"
            fillHeight
          />
        </div>
      </div>
    </div>
  )
}
