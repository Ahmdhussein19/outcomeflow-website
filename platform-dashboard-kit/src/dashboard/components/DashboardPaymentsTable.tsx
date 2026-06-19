import { WalletCards } from "lucide-react"
import { DataTable, dataTableClasses } from "@platform-kit/components/DataTable"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@platform-kit/ui/table"
import {
  formatDashboardCurrency,
  formatDashboardDate,
} from "@platform-kit/dashboard/data/mockDashboardData"
import type { DashboardPaymentRow } from "@platform-kit/dashboard/types"
import { StatusBadge } from "@platform-kit/badges/StatusBadge"

interface DashboardPaymentsTableProps {
  payments: DashboardPaymentRow[]
  title?: string
  limit?: number
}

export function DashboardPaymentsTable({
  payments,
  title = "Recent payments",
  limit,
}: DashboardPaymentsTableProps) {
  const rows = limit ? payments.slice(0, limit) : payments

  return (
    <DataTable
      title={title}
      icon={WalletCards}
      badge={rows.length || undefined}
      minWidth={920}
    >
      <TableHeader className={dataTableClasses.head}>
        <TableRow className={dataTableClasses.headerRow}>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Recipient</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Type</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Program</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Quarter</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Amount</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Processed</TableHead>
          <TableHead className="font-mono text-[12px] text-muted-foreground">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className={dataTableClasses.emptyCell}>
              No payments recorded
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={row.payment_id} className={dataTableClasses.row}>
              <TableCell className={`${dataTableClasses.cell} font-medium`}>
                {row.recipient_name}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} capitalize text-foreground/70`}>
                {row.payment_type}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} text-foreground/70`}>
                {row.program_name ?? "—"}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {row.quarter_code ?? "—"}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {formatDashboardCurrency(row.amount, row.currency)}
              </TableCell>
              <TableCell className={`${dataTableClasses.cell} font-mono text-[11px]`}>
                {formatDashboardDate(row.payment_date)}
              </TableCell>
              <TableCell className={dataTableClasses.cell}>
                <StatusBadge value={row.payment_status} />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </DataTable>
  )
}
