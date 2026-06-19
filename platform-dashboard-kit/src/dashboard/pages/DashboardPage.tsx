"use client"

import {
  Activity,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  Star,
  WalletCards,
} from "lucide-react"
import { PageHeader } from "@platform-kit/components/PageHeader"
import { Button } from "@platform-kit/ui/button"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardHeaderActions,
  CardHeaderLink,
  CardHeaderMenu,
  CardInsetContent,
  CardInsetHeader,
  CardInsetSplit,
  CardMetricCard,
  CardMetricCell,
  CardMetricInfo,
  CardSummary,
  CardSummaryRing,
} from "@platform-kit/ui/card"
import { DashboardDueDiligencePanel } from "@platform-kit/dashboard/components/DashboardDueDiligencePanel"
import { DashboardPaymentsTable } from "@platform-kit/dashboard/components/DashboardPaymentsTable"
import { DashboardSection } from "@platform-kit/dashboard/components/DashboardSection"
import { DashboardSessionsTable } from "@platform-kit/dashboard/components/DashboardSessionsTable"
import { DashboardSubmissionsTable } from "@platform-kit/dashboard/components/DashboardSubmissionsTable"
import { DashboardTenantProgramsPanel } from "@platform-kit/dashboard/components/DashboardTenantProgramsPanel"
import { LearnersByQuarterChart } from "@platform-kit/dashboard/components/LearnersByQuarterChart"
import { PipelineIntakeMetricRow } from "@platform-kit/dashboard/components/PipelineIntakeMetricRow"
import { PipelineStagesChart } from "@platform-kit/dashboard/components/PipelineStagesChart"
import { QuickActionsPanel } from "@platform-kit/dashboard/components/QuickActionsPanel"
import { RecentActivityFeed } from "@platform-kit/dashboard/components/RecentActivityFeed"
import { SessionsByMonthChart } from "@platform-kit/dashboard/components/SessionsByMonthChart"
import { StartupSectorsChart } from "@platform-kit/dashboard/components/StartupSectorsChart"
import { StartupSectorsSummary } from "@platform-kit/dashboard/components/StartupSectorsSummary"
import { mainDashboardSparklines } from "@platform-kit/dashboard/data/dashboardSparklines"
import {
  formatDashboardCurrency,
  mockMainDashboardData,
  mockSubmissionsDashboardData,
} from "@platform-kit/dashboard/data/mockDashboardData"
import { ROUTES } from "@platform-kit/config/routes"

const spark = mainDashboardSparklines

export default function DashboardPage() {
  const data = mockMainDashboardData
  const pipeline = mockSubmissionsDashboardData

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={LayoutDashboard} title="Tenant overview" />

      <DashboardSection title="Tenant programs">
        <DashboardTenantProgramsPanel
          totalPrograms={data.total_programs}
          totalCohorts={data.total_cohorts}
          totalStartups={data.total_startups}
          totalTrainers={data.total_trainers}
          programs={data.tenant_programs}
          startupsByProgram={data.programs_by_startup}
        />
      </DashboardSection>

      <DashboardSection title="Pipeline">
        <PipelineIntakeMetricRow
          applications={data.total_applications}
          pendingReview={data.pending_submissions}
          approvedCount={pipeline.approved_count}
        />

        <PipelineStagesChart data={data.pipeline_stages} />

        <div className="grid gap-3 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <CardSummary
              header={
                <CardHeader
                  title="Reporting summary"
                  actions={
                    <CardHeaderActions>
                      <CardHeaderLink href={ROUTES.DASHBOARD_SUBMISSIONS} label="Open submissions" />
                    </CardHeaderActions>
                  }
                />
              }
            >
              <CardInsetContent>
                <CardInsetHeader
                  title="Pending submissions (current period)"
                  info={
                    <CardMetricInfo label="Submissions awaiting review across active programs." />
                  }
                  actions={
                    <Button type="button" variant="outline" size="sm">
                      + Add reminder
                    </Button>
                  }
                />
                <CardInsetSplit
                  leading={<CardSummaryRing value={String(data.pending_submissions)} />}
                >
                  <p className="text-body-sm text-foreground/60">
                    {data.pending_submissions} submissions need review across {data.total_programs}{" "}
                    programs. Trainer payments of{" "}
                    {formatDashboardCurrency(data.trainer_payments_total)} processed with{" "}
                    {formatDashboardCurrency(data.trainer_payments_pending)} still pending
                    approval.
                  </p>
                </CardInsetSplit>
              </CardInsetContent>
            </CardSummary>
          </div>

          <div className="xl:col-span-4">
            <QuickActionsPanel />
          </div>
        </div>
      </DashboardSection>

      <DashboardSection title="Portfolio">
        <div className="grid gap-3 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <StartupSectorsChart data={data.startup_sectors} />
          </div>
          <div className="xl:col-span-5">
            <StartupSectorsSummary sectors={data.startup_sectors} />
          </div>
        </div>
      </DashboardSection>

      <DashboardSection title="Due diligence">
        <DashboardDueDiligencePanel
          summary={data.due_diligence_summary}
          cases={data.due_diligence_cases}
        />
      </DashboardSection>

      <DashboardSection title="Quality & obligations">
        <div className="grid gap-3 lg:grid-cols-2">
          <CardMetricCard header={<CardHeader icon={Star} title="Quality" />}>
            <CardMetricCell
              label="Avg session rating"
              info={<CardMetricInfo label="Mean feedback score from completed sessions." />}
              value={data.avg_rating != null ? data.avg_rating.toFixed(1) : "—"}
              trend={{ direction: "up", label: "0.1" }}
              chart={<CardMetricSparkline data={[...spark.rating]} />}
            />
            <CardMetricCell
              label="Feedback responses"
              value={data.feedback_responses}
              trend={{ direction: "up", label: "4.7%" }}
              chart={<CardMetricSparkline data={[...spark.feedback]} colorVariant={sparklineColorForMetric("Feedback responses")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={WalletCards} title="Obligations" />}>
            <CardMetricCell
              label="Pending payments"
              info={<CardMetricInfo label="Program and trainer payments awaiting processing." />}
              value={data.pending_payments}
              trend={{ direction: "up", label: "1 more" }}
              chart={<CardMetricSparkline data={[...spark.pendingPayments]} colorVariant={sparklineColorForMetric("Pending payments")} />}
            />
            <CardMetricCell
              label="Upcoming sessions"
              value={data.upcoming_sessions}
              trend={{ direction: "down", label: "20%" }}
              chart={<CardMetricSparkline data={[...spark.upcomingSessions]} colorVariant={sparklineColorForMetric("Upcoming sessions")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="Performance snapshot">
        <div className="grid gap-3 lg:grid-cols-2">
          <CardMetricCard
            header={
              <CardHeader
                icon={Gauge}
                title="Performance"
                actions={
                  <CardHeaderActions>
                    <CardHeaderMenu
                      items={[{ label: "View details" }, { label: "Export data" }]}
                    />
                  </CardHeaderActions>
                }
              />
            }
          >
            <CardMetricCell
              label="Submission rate"
              info={
                <CardMetricInfo label="Share of cohort startups with at least one approved submission." />
              }
              value={`${data.submission_rate}%`}
              trend={{ direction: "down", label: "2.3%" }}
              chart={<CardMetricSparkline data={[...spark.submissionRate]} />}
            />
            <CardMetricCell
              label="Session completion"
              info={<CardMetricInfo label="Completed sessions vs scheduled (rolling 90 days)." />}
              value={`${data.session_completion_rate}%`}
              trend={{ direction: "down", label: "1.4%" }}
              chart={<CardMetricSparkline data={[...spark.sessionCompletion]} colorVariant={sparklineColorForMetric("Session completion")} />}
            />
          </CardMetricCard>

          <CardMetricCard
            header={
              <CardHeader
                icon={Activity}
                title="Activity"
                actions={
                  <CardHeaderActions>
                    <CardHeaderMenu items={[{ label: "View activity log" }]} />
                  </CardHeaderActions>
                }
              />
            }
          >
            <CardMetricCell
              label="Program reach"
              info={<CardMetricInfo label="Active startups across all programs this month." />}
              value={data.total_startups}
              trend={{ direction: "down", label: "1 startup" }}
              chart={<CardMetricSparkline data={[...spark.programReach]} />}
            />
            <CardMetricCell
              label="Sessions held"
              value={data.completed_sessions}
              trend={{ direction: "down", label: "1.3%" }}
              chart={<CardMetricSparkline data={[...spark.sessionsHeld]} colorVariant={sparklineColorForMetric("Sessions held")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="Impact">
        <CardMetricCard header={<CardHeader icon={GraduationCap} title="Outcomes" />}>
          <CardMetricCell
            label="Total learners"
            info={<CardMetricInfo label="Sum of approved learner indicators across programs." />}
            value={data.total_learners.toLocaleString()}
            trend={{ direction: "up", label: "0.9%" }}
            chart={<CardMetricSparkline data={[...spark.learners]} />}
          />
          <CardMetricCell
            label="Jobs created"
            info={
              <CardMetricInfo label="Approved employment outcomes from quarterly submissions." />
            }
            value={data.total_jobs.toLocaleString()}
            trend={{ direction: "up", label: "0.8%" }}
            chart={<CardMetricSparkline data={[...spark.jobs]} colorVariant={sparklineColorForMetric("Jobs created")} />}
          />
        </CardMetricCard>
      </DashboardSection>

      <DashboardSection title="Volume trends">
        <div className="grid gap-3 lg:grid-cols-2">
          <SessionsByMonthChart data={data.sessions_by_month} />
          <LearnersByQuarterChart data={data.learners_by_quarter} />
        </div>
      </DashboardSection>

      <DashboardSection title="Recent records">
        <div className="grid gap-3 xl:grid-cols-2">
          <DashboardSubmissionsTable submissions={data.recent_submissions} limit={5} />
          <DashboardSessionsTable sessions={data.recent_sessions} limit={5} />
        </div>
      </DashboardSection>

      <DashboardSection title="Activity & finance">
        <div className="grid gap-3 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <RecentActivityFeed activities={data.recent_activities} />
          </div>
          <div className="xl:col-span-5">
            <DashboardPaymentsTable
              payments={data.recent_payments}
              limit={5}
              title="Recent payments"
            />
          </div>
        </div>
      </DashboardSection>
    </div>
  )
}
