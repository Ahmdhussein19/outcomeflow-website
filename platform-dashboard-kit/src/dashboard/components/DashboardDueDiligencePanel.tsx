"use client"

import { ShieldCheck } from "lucide-react"
import { DataTable, dataTableClasses } from "@platform-kit/components/DataTable"
import { Button } from "@platform-kit/ui/button"
import { CardHeader, CardMetricCard, CardMetricCell, CardMetricInfo } from "@platform-kit/ui/card"
import { CardMetricSparkline, sparklineColorForMetric } from "@platform-kit/ui/card-metric-sparkline"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@platform-kit/ui/table"
import { formatDashboardDate } from "@platform-kit/dashboard/data/mockDashboardData"
import type { DashboardDueDiligenceRow, DueDiligenceSummary } from "@platform-kit/dashboard/types"
import { DdStatusBadge } from "@platform-kit/badges/DdStatusBadge"
import { formatDdValue } from "@platform-kit/badges/dd-utils"

const readinessSparkline = [
  { value: 58 },
  { value: 62 },
  { value: 59 },
  { value: 65 },
  { value: 61 },
  { value: 67 },
  { value: 64 },
]

interface DashboardDueDiligencePanelProps {
  summary: DueDiligenceSummary
  cases: DashboardDueDiligenceRow[]
}

export function DashboardDueDiligencePanel({ summary, cases }: DashboardDueDiligencePanelProps) {
  return (
    <div className="grid gap-3 xl:grid-cols-12">
      <div className="xl:col-span-4">
        <CardMetricCard header={<CardHeader icon={ShieldCheck} title="DD queue" />}>
          <CardMetricCell
            label="Active cases"
            info={<CardMetricInfo label="Cases in exploratory or confirmatory phase." />}
            value={summary.active_cases}
            trend={{ direction: "up", label: "2 new" }}
            chart={<CardMetricSparkline data={readinessSparkline} />}
          />
          <CardMetricCell
            label="IC review"
            value={summary.ic_review}
            trend={{ direction: "down", label: "1 cleared" }}
            chart={
              <CardMetricSparkline
                data={[...readinessSparkline].reverse()}
                colorVariant={sparklineColorForMetric("IC review")}
              />
            }
          />
        </CardMetricCard>
      </div>

      <div className="xl:col-span-8">
        <DataTable
          title="Due diligence pipeline"
          icon={ShieldCheck}
          badge={cases.length}
          minWidth={880}
          actions={
            <Button variant="outline" size="sm" disabled aria-disabled>
              Open DD workspace
            </Button>
          }
        >
          <TableHeader className={dataTableClasses.head}>
            <TableRow className={dataTableClasses.headerRow}>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Target</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Sector</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Phase</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Strategy</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Readiness</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Recommendation</TableHead>
              <TableHead className="font-mono text-[12px] text-muted-foreground">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cases.map((row) => (
              <TableRow key={row.case_id} className={dataTableClasses.row}>
                <TableCell className={`${dataTableClasses.cell} font-medium`}>{row.target_name}</TableCell>
                <TableCell className={`${dataTableClasses.cell} text-foreground/70`}>
                  {row.sector}
                </TableCell>
                <TableCell className={dataTableClasses.cell}>
                  <DdStatusBadge value={row.phase} />
                </TableCell>
                <TableCell className={`${dataTableClasses.cell} capitalize text-foreground/70`}>
                  {formatDdValue(row.strategy)}
                </TableCell>
                <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                  {row.readiness_score != null ? `${row.readiness_score}%` : "—"}
                </TableCell>
                <TableCell className={dataTableClasses.cell}>
                  <DdStatusBadge value={row.recommendation} />
                </TableCell>
                <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                  {formatDashboardDate(row.updated_at)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      </div>
    </div>
  )
}
