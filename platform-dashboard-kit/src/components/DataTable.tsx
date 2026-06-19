import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { CardHeaderActions, CardPanel, cardInsetBleed } from "@platform-kit/ui/card"
import { Table } from "@platform-kit/ui/table"
import { TablePagination, type TablePaginationState } from "@platform-kit/components/TablePagination"
import { cn } from "@platform-kit/lib/utils"

export const DATA_TABLE_MIN_WIDTH = 920

export const dataTableClasses = {
  head: "",
  headerRow: "h-10 border-b border-border-card hover:bg-transparent",
  row: "h-12 border-b border-border-subtle hover:bg-surface-row-hover",
  cell: "px-4 text-body-sm text-foreground",
  emptyCell: "h-[200px] px-4 text-center text-body-sm text-muted-foreground",
} as const

interface DataTableProps {
  title: string
  icon?: LucideIcon
  badge?: string | number
  actions?: ReactNode
  description?: ReactNode
  children: ReactNode
  note?: ReactNode
  pagination?: TablePaginationState
  minWidth?: number
  className?: string
}

function DataTableHeaderActions({
  note,
  actions,
}: {
  note?: ReactNode
  actions?: ReactNode
}) {
  if (!note && !actions) return undefined

  return (
    <CardHeaderActions className="items-center justify-end gap-x-3 gap-y-1">
      {note ? <div className="flex items-center">{note}</div> : null}
      {actions}
    </CardHeaderActions>
  )
}

export function DataTable({
  title,
  icon,
  badge,
  actions,
  description,
  children,
  note,
  pagination,
  minWidth = DATA_TABLE_MIN_WIDTH,
  className,
}: DataTableProps) {
  return (
    <CardPanel
      title={title}
      icon={icon}
      badge={badge}
      actions={DataTableHeaderActions({ note, actions })}
      description={description}
      bleed
      className={className}
    >
      <Table className="w-full" style={{ minWidth }}>
        {children}
      </Table>
      {pagination ? <TablePagination {...pagination} /> : null}
    </CardPanel>
  )
}

/** Table body wrapper when the card shell is provided by a parent `CardPanel`. */
export function DataTableBody({
  children,
  pagination,
  minWidth = DATA_TABLE_MIN_WIDTH,
  className,
}: {
  children: ReactNode
  pagination?: TablePaginationState
  minWidth?: number
  className?: string
}) {
  return (
    <div className={cn(cardInsetBleed(), className)}>
      <Table className="w-full" style={{ minWidth }}>
        {children}
      </Table>
      {pagination ? <TablePagination {...pagination} /> : null}
    </div>
  )
}
