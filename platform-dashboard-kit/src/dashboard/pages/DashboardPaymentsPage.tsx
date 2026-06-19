"use client"

import { Activity, Gauge, WalletCards } from "lucide-react"
import { PageHeader } from "@platform-kit/components/PageHeader"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  CardHeader,
  CardMetricCard,
  CardMetricCell,
  CardMetricGrid,
  CardMetricInfo,
  CardSummary,
} from "@platform-kit/ui/card"
import { DashboardPaymentsTable } from "@platform-kit/dashboard/components/DashboardPaymentsTable"
import { DashboardSection } from "@platform-kit/dashboard/components/DashboardSection"
import { PaymentVolumeChart } from "@platform-kit/dashboard/components/PaymentVolumeChart"
import { SubmissionStatusChart } from "@platform-kit/dashboard/components/SubmissionStatusChart"
import { paymentsDashboardSparklines } from "@platform-kit/dashboard/data/dashboardSparklines"
import {
  formatDashboardCurrency,
  mockPaymentsDashboardData,
} from "@platform-kit/dashboard/data/mockDashboardData"

const spark = paymentsDashboardSparklines

export default function DashboardPaymentsPage() {
  const data = mockPaymentsDashboardData

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={WalletCards} title="Payment obligations" />

      <DashboardSection title="Disbursement snapshot">
        <div className="grid gap-3 xl:grid-cols-12 xl:items-stretch">
          <div className="flex flex-col gap-3 xl:col-span-5">
            <CardSummary fill header={<CardHeader icon={Gauge} title="Total disbursed" />}>
              <CardMetricGrid className="grid-cols-1 sm:grid-cols-1 sm:divide-x-0">
                <CardMetricCell
                  label="Total disbursed"
                  info={
                    <CardMetricInfo label="Program and trainer payments processed to date." />
                  }
                  value={formatDashboardCurrency(data.total_disbursed)}
                  trend={{ direction: "down", label: "1.4%" }}
                  chart={<CardMetricSparkline data={[...spark.disbursed]} />}
                />
              </CardMetricGrid>
            </CardSummary>

            <CardSummary fill header={<CardHeader icon={Gauge} title="Program payments" />}>
              <CardMetricGrid className="grid-cols-1 sm:grid-cols-1 sm:divide-x-0">
                <CardMetricCell
                  label="Program payments"
                  info={<CardMetricInfo label="Startup milestone disbursements." />}
                  value={formatDashboardCurrency(data.program_payments_total)}
                  trend={{ direction: "down", label: "0.8%" }}
                  chart={
                    <CardMetricSparkline
                      data={[...spark.program]}
                      colorVariant={sparklineColorForMetric("Program payments")}
                    />
                  }
                />
              </CardMetricGrid>
            </CardSummary>
          </div>

          <div className="h-full min-h-0 xl:col-span-7">
            <PaymentVolumeChart data={data.volume_by_month} fillHeight />
          </div>
        </div>
      </DashboardSection>

      <DashboardSection title="Obligations">
        <div className="grid gap-3 lg:grid-cols-2">
          <CardMetricCard header={<CardHeader icon={Activity} title="Obligations" />}>
            <CardMetricCell
              label="Pending amount"
              info={<CardMetricInfo label="Approved payments awaiting finance processing." />}
              value={formatDashboardCurrency(data.pending_amount)}
              trend={{ direction: "up", label: "4.8%" }}
              chart={<CardMetricSparkline data={[...spark.pendingAmount]} />}
            />
            <CardMetricCell
              label="Trainer payments"
              value={formatDashboardCurrency(data.trainer_payments_total)}
              trend={{ direction: "down", label: "4.5%" }}
              chart={<CardMetricSparkline data={[...spark.trainer]} colorVariant={sparklineColorForMetric("Trainer payments")} />}
            />
          </CardMetricCard>

          <CardMetricCard header={<CardHeader icon={WalletCards} title="Processing" />}>
            <CardMetricCell
              label="Processed"
              info={<CardMetricInfo label="Payments completed in the current fiscal period." />}
              value={data.processed_count}
              trend={{ direction: "down", label: "3.1%" }}
              chart={<CardMetricSparkline data={[...spark.processed]} />}
            />
            <CardMetricCell
              label="Pending count"
              value={data.pending_count}
              trend={{ direction: "up", label: "1 more" }}
              chart={<CardMetricSparkline data={[...spark.pendingCount]} colorVariant={sparklineColorForMetric("Pending count")} />}
            />
          </CardMetricCard>
        </div>
      </DashboardSection>

      <DashboardSection title="Status & ledger">
        <SubmissionStatusChart
          data={data.by_status}
          title="Payment status"
          description="Processed, pending, and failed payments"
        />

        <DashboardPaymentsTable payments={data.payments} title="All payments" />
      </DashboardSection>
    </div>
  )
}
