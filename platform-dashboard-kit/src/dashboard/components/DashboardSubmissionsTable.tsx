import { FileText } from "lucide-react"
import { DataTable, dataTableClasses } from "@platform-kit/components/DataTable"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@platform-kit/ui/table"
import {
  formatDashboardDate,
} from "@platform-kit/dashboard/data/mockDashboardData"
import type { DashboardSubmissionRow } from "@platform-kit/dashboard/types"
import { StatusBadge } from "@platform-kit/badges/StatusBadge"

interface DashboardSubmissionsTableProps {
  submissions: DashboardSubmissionRow[]
  title?: string
  limit?: number
}

export function DashboardSubmissionsTable({
  submissions,
  title = "Recent submissions",
  limit,
}: DashboardSubmissionsTableProps) {
  const rows = limit ? submissions.slice(0, limit) : submissions

  return (
    <DataTable
      title={title}
      icon={FileText}
      badge={rows.length || undefined}
      minWidth={960}
    >
      <TableHeader className={dataTableClasses.head}>
        <TableRow className={dataTableClasses.headerRow}>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Startup</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Program</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Quarter</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Learners</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Jobs</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Submitted</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className={dataTableClasses.emptyCell}>
              No submissions yet
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={row.submission_id} className={dataTableClasses.row}>
              <TableCell className={dataTableClasses.cell}>
                <div className="min-w-0">
                  <p className="truncate font-medium">{row.startup_name}</p>
                  <p className="font-mono text-[10px] text-muted-foreground">{row.startup_code}</p>
                </div>
              </TableCell>
              <TableCell className={dataTableClasses.cell}>
                <span className="text-foreground/70">{row.program_name}</span>
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {row.quarter_code}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {row.learners?.toLocaleString() ?? "—"}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {row.jobs_created?.toLocaleString() ?? "—"}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {formatDashboardDate(row.submitted_at)}
              </TableCell>
              <TableCell className={dataTableClasses.cell}>
                <StatusBadge value={row.status} />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </DataTable>
  )
}
