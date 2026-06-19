"use client"

import { Activity, Clock, FileText, Gauge, ListChecks } from "lucide-react"
import { PageHeader } from "@platform-kit/components/PageHeader"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardMetricCard,
  CardMetricCell,
  CardMetricInfo,
} from "@platform-kit/ui/card"
import { DashboardSection } from "@platform-kit/dashboard/components/DashboardSection"
import { DashboardSubmissionsTable } from "@platform-kit/dashboard/components/DashboardSubmissionsTable"
import { LearnersByQuarterChart } from "@platform-kit/dashboard/components/LearnersByQuarterChart"
import { ProgramBreakdownChart } from "@platform-kit/dashboard/components/ProgramBreakdownChart"
import { SubmissionStatusChart } from "@platform-kit/dashboard/components/SubmissionStatusChart"
import { submissionsDashboardSparklines } from "@platform-kit/dashboard/data/dashboardSparklines"
import { mockSubmissionsDashboardData } from "@platform-kit/dashboard/data/mockDashboardData"
import type { StatusCount } from "@platform-kit/dashboard/types"

const spark = submissionsDashboardSparklines

function statusCount(breakdown: StatusCount[], status: string) {
  return breakdown.find((item) => item.status === status)?.count ?? 0
}

export default function DashboardSubmissionsPage() {
  const data = mockSubmissionsDashboardData
  const underReviewCount = statusCount(data.status_breakdown, "under_review")
  const needsRevisionCount = statusCount(data.status_breakdown, "needs_revision")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={FileText} title="Submission pipeline" />

      <DashboardSection title="Pipeline snapshot">
        <div className="grid gap-3 lg:grid-cols-2">
          <CardMetricCard header={<CardHeader icon={Gauge} title="Throughput" />}>
            <CardMetricCell
              label="Total submissions"
              info={<CardMetricInfo label="All quarterly submissions across active programs." />}
              value={data.total_submissions}
              trend={{ direction: "up", label: "4.2%" }}
              chart={<CardMetricSparkline data={[...spark.total]} />}
            />
            <CardMetricCell
              label="Pending review"
              info={<CardMetricInfo label="Submitted, under review, or needs revision." />}
              value={data.pending_review}
              trend={{ direction: "down", label: "3.3%" }}
              chart={<CardMetricSparkline data={[...spark.pendingReview]} colorVariant={sparklineColorForMetric("Pending review")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={Activity} title="Outcomes" />}>
            <CardMetricCell
              label="Approved"
              info={<CardMetricInfo label="Includes approved and paid submission statuses." />}
              value={data.approved_count}
              trend={{ direction: "up", label: "2.6%" }}
              chart={<CardMetricSparkline data={[...spark.approved]} />}
            />
            <CardMetricCell
              label="Approval rate"
              value={`${data.approval_rate}%`}
              trend={{ direction: "down", label: "0.9%" }}
              chart={<CardMetricSparkline data={[...spark.approvalRate]} colorVariant={sparklineColorForMetric("Approval rate")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="Volume breakdown">
        <div className="grid gap-3 lg:grid-cols-2">
          <SubmissionStatusChart data={data.status_breakdown} />
          <ProgramBreakdownChart
            data={data.by_program}
            title="Submissions by program"
            description="Quarterly reporting volume by program"
          />
        </div>

        <LearnersByQuarterChart
          data={data.by_quarter}
          title="Submissions by quarter"
          description="Reporting volume — dips between deadline cycles are normal"
        />
      </DashboardSection>

      <DashboardSection title="Backlog">
        <div className="grid gap-3 lg:grid-cols-3">
          <CardMetricCard header={<CardHeader icon={FileText} title="Backlog" />}>
            <CardMetricCell
              label="Draft"
              info={<CardMetricInfo label="Submissions started but not yet submitted." />}
              value={data.draft_count}
              trend={{ direction: "down", label: "8.3%" }}
              chart={<CardMetricSparkline data={[...spark.draft]} />}
            />
            <CardMetricCell
              label="Rejected"
              value={data.rejected_count}
              trend={{ direction: "down", label: "Flat" }}
              chart={<CardMetricSparkline data={[...spark.rejected]} colorVariant={sparklineColorForMetric("Rejected")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={ListChecks} title="Review queue" />}>
            <CardMetricCell
              label="Under review"
              info={<CardMetricInfo label="Submissions currently with program reviewers." />}
              value={underReviewCount}
              trend={{ direction: "up", label: "2" }}
              chart={<CardMetricSparkline data={[...spark.underReview]} />}
            />
            <CardMetricCell
              label="Needs revision"
              info={<CardMetricInfo label="Returned to startups awaiting resubmission." />}
              value={needsRevisionCount}
              trend={{ direction: "down", label: "1" }}
              chart={<CardMetricSparkline data={[...spark.needsRevision]} colorVariant={sparklineColorForMetric("Needs revision")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={Clock} title="Deadlines" />}>
            <CardMetricCell
              label="Overdue"
              info={<CardMetricInfo label="Submissions past the reporting deadline." />}
              value={data.overdue_submissions}
              trend={{ direction: "down", label: "2" }}
              chart={<CardMetricSparkline data={[...spark.overdue]} />}
            />
            <CardMetricCell
              label="Due this week"
              info={<CardMetricInfo label="Submissions with deadlines in the next 7 days." />}
              value={data.due_this_week}
              trend={{ direction: "up", label: "3" }}
              chart={<CardMetricSparkline data={[...spark.dueThisWeek]} colorVariant={sparklineColorForMetric("Due this week")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="All submissions">
        <DashboardSubmissionsTable submissions={data.submissions} title="All submissions" />
      </DashboardSection>
    </div>
  )
}
