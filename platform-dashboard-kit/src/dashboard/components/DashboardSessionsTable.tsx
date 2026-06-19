import { CalendarDays } from "lucide-react"
import { DataTable, dataTableClasses } from "@platform-kit/components/DataTable"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@platform-kit/ui/table"
import { formatDashboardDate } from "@platform-kit/dashboard/data/mockDashboardData"
import type { DashboardSessionRow } from "@platform-kit/dashboard/types"
import { StatusBadge } from "@platform-kit/badges/StatusBadge"

interface DashboardSessionsTableProps {
  sessions: DashboardSessionRow[]
  title?: string
  limit?: number
}

export function DashboardSessionsTable({
  sessions,
  title = "Recent sessions",
  limit,
}: DashboardSessionsTableProps) {
  const rows = limit ? sessions.slice(0, limit) : sessions

  return (
    <DataTable
      title={title}
      icon={CalendarDays}
      badge={rows.length || undefined}
      minWidth={960}
    >
      <TableHeader className={dataTableClasses.head}>
        <TableRow className={dataTableClasses.headerRow}>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Topic</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Type</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Program</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Trainer</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Scheduled</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Rating</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className={dataTableClasses.emptyCell}>
              No sessions scheduled
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={row.session_id} className={dataTableClasses.row}>
              <TableCell className={dataTableClasses.cell}>
                <div className="min-w-0">
                  <p className="truncate font-medium">{row.topic}</p>
                  {row.startup_name ? (
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {row.startup_name}
                    </p>
                  ) : null}
                </div>
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} capitalize text-foreground/70`}>
                {row.session_type}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} text-foreground/70`}>
                {row.program_name}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} text-foreground/70`}>
                {row.trainer_name ?? "—"}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {formatDashboardDate(row.start_time)}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {row.avg_rating != null ? row.avg_rating.toFixed(1) : "—"}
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
