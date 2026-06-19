"use client"

import { Activity, CalendarDays, Gauge, Star } from "lucide-react"
import { PageHeader } from "@platform-kit/components/PageHeader"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardMetricCard,
  CardMetricCell,
  CardMetricInfo,
} from "@platform-kit/ui/card"
import { DashboardSection } from "@platform-kit/dashboard/components/DashboardSection"
import { DashboardSessionsTable } from "@platform-kit/dashboard/components/DashboardSessionsTable"
import { ProgramBreakdownChart } from "@platform-kit/dashboard/components/ProgramBreakdownChart"
import { SessionsByMonthChart } from "@platform-kit/dashboard/components/SessionsByMonthChart"
import { sessionsDashboardSparklines } from "@platform-kit/dashboard/data/dashboardSparklines"
import { mockSessionsDashboardData } from "@platform-kit/dashboard/data/mockDashboardData"

const spark = sessionsDashboardSparklines

export default function DashboardSessionsPage() {
  const data = mockSessionsDashboardData

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={CalendarDays} title="Sessions overview" />

      <DashboardSection title="Delivery snapshot">
        <div className="grid gap-3 lg:grid-cols-2">
          <CardMetricCard header={<CardHeader icon={Gauge} title="Delivery" />}>
            <CardMetricCell
              label="Total sessions"
              info={<CardMetricInfo label="All workshops and mentorship sessions on record." />}
              value={data.total_sessions}
              trend={{ direction: "down", label: "2.1%" }}
              chart={<CardMetricSparkline data={[...spark.total]} />}
            />
            <CardMetricCell
              label="Completed"
              value={data.completed_sessions}
              trend={{ direction: "up", label: "2.6%" }}
              chart={<CardMetricSparkline data={[...spark.completed]} colorVariant={sparklineColorForMetric("Completed")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={Activity} title="Schedule" />}>
            <CardMetricCell
              label="Upcoming"
              info={<CardMetricInfo label="Scheduled sessions in the next 30 days." />}
              value={data.upcoming_sessions}
              trend={{ direction: "down", label: "20%" }}
              chart={<CardMetricSparkline data={[...spark.upcoming]} />}
            />
            <CardMetricCell
              label="Cancelled"
              value={data.cancelled_sessions}
              trend={{ direction: "up", label: "1 more" }}
              chart={<CardMetricSparkline data={[...spark.cancelled]} colorVariant={sparklineColorForMetric("Cancelled")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="Session trends">
        <div className="grid gap-3 lg:grid-cols-2">
          <SessionsByMonthChart data={data.sessions_by_month} />
          <ProgramBreakdownChart
            data={data.by_program}
            title="Sessions by program"
            description="Workshops and mentorship across programs"
            fill="var(--chart-1)"
          />
        </div>
      </DashboardSection>

      <DashboardSection title="Feedback & format">
        <div className="grid gap-3 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <CardMetricCard header={<CardHeader icon={Star} title="Feedback" />}>
              <CardMetricCell
                label="Avg rating"
                info={<CardMetricInfo label="Mean score from post-session feedback forms." />}
                value={data.avg_rating != null ? data.avg_rating.toFixed(1) : "—"}
                trend={{ direction: "up", label: "0.2" }}
                chart={<CardMetricSparkline data={[...spark.rating]} />}
              />
              <CardMetricCell
                label="Responses"
                value={data.feedback_responses}
                trend={{ direction: "up", label: "6.3%" }}
                chart={<CardMetricSparkline data={[...spark.feedback]} colorVariant={sparklineColorForMetric("Feedback responses")} />}
              />
            </CardMetricCard>
          </div>

          <div className="xl:col-span-7">
            <ProgramBreakdownChart
              data={data.by_type.map((item) => ({ program: item.status, count: item.count }))}
              title="Sessions by type"
              description="Mentorship vs workshop distribution"
              fill="var(--chart-1)"
            />
          </div>
        </div>
      </DashboardSection>

      <DashboardSection title="All sessions">
        <DashboardSessionsTable sessions={data.sessions} title="All sessions" />
      </DashboardSection>
    </div>
  )
}
