"use client"

import { useRef } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"
import { Button } from "@platform-kit/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@platform-kit/ui/select"
import { preserveScrollPosition } from "@platform-kit/lib/preserveScrollPosition"
import {
  formatCount,
  getVisiblePages,
  normalizePaginationDisplay,
  shouldShowTablePagination,
  type TablePaginationState,
} from "@platform-kit/lib/paginationUtils"
import { cn } from "@platform-kit/lib/utils"

export {
  DEFAULT_TABLE_PAGE_SIZE,
  TABLE_PAGE_SIZE_OPTIONS,
  type TablePaginationState,
} from "@platform-kit/lib/paginationUtils"

const filterControlClassName = "h-8 text-sm/relaxed"
const dataTableTouchTriggerClassName = "max-sm:h-11"
const dataTableTouchIconButtonClassName = "max-sm:h-11 max-sm:min-w-11"

interface TablePaginationProps extends TablePaginationState {}

export function TablePagination(props: TablePaginationProps) {
  const navRef = useRef<HTMLElement>(null)

  if (!shouldShowTablePagination(props)) {
    return null
  }

  const {
    currentPage,
    totalPages,
    pageSize,
    pageSizeOptions,
    startItem,
    endItem,
    showRange,
  } = normalizePaginationDisplay(props)

  const { onPageChange, onPageSizeChange, totalItems } = props
  const visiblePages = getVisiblePages(currentPage, totalPages)

  const handlePageChange = (page: number) => {
    preserveScrollPosition(() => onPageChange(page), navRef.current)
  }

  const handlePageSizeChange = (nextPageSize: number) => {
    if (!onPageSizeChange) return
    preserveScrollPosition(() => onPageSizeChange(nextPageSize), navRef.current)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Table pagination"
      className={cn(
        "flex flex-wrap items-center justify-between gap-2",
        "border-t-[0.5px] border-border-subtle bg-section-fill",
        "px-3 py-2",
        "max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:px-2 max-sm:py-3"
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-2",
          "max-sm:w-full max-sm:justify-between"
        )}
      >
        {showRange && totalItems != null ? (
          <p
            className="typo-table-header tabular-nums text-muted-foreground"
            dir="ltr"
          >
            Showing {formatCount(startItem)} to {formatCount(endItem)} of{" "}
            {formatCount(totalItems)}
          </p>
        ) : null}
        {onPageSizeChange ? (
          <div className="flex items-center gap-2">
            <span className="typo-table-header text-muted-foreground">Rows</span>
            <Select
              value={String(pageSize)}
              onValueChange={(value: string) => handlePageSizeChange(Number(value))}
            >
              <SelectTrigger
                variant="field"
                aria-label="Rows per page"
                className={cn(
                  filterControlClassName,
                  dataTableTouchTriggerClassName,
                  "w-fit min-w-0 max-w-full rounded-sm sm:max-w-[4.5rem]"
                )}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-1",
          "max-sm:w-full max-sm:justify-center max-sm:pt-1"
        )}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className={dataTableTouchIconButtonClassName}
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(1)}
          aria-label="First page"
        >
          <ChevronsLeft className="size-3" strokeWidth={1.5} />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className={dataTableTouchIconButtonClassName}
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-3" strokeWidth={1.5} />
        </Button>

        {visiblePages.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden
              className="typo-table-header px-1 text-muted-foreground"
            >
              …
            </span>
          ) : (
            <Button
              key={item}
              type="button"
              variant={item === currentPage ? "outline" : "ghost"}
              size="sm"
              className={cn(
                "min-w-6 px-1.5",
                "max-sm:min-h-11 max-sm:min-w-11"
              )}
              aria-label={`Page ${item}`}
              aria-current={item === currentPage ? "page" : undefined}
              onClick={() => handlePageChange(item)}
            >
              {item}
            </Button>
          )
        )}

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className={dataTableTouchIconButtonClassName}
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="size-3" strokeWidth={1.5} />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className={dataTableTouchIconButtonClassName}
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(totalPages)}
          aria-label="Last page"
        >
          <ChevronsRight className="size-3" strokeWidth={1.5} />
        </Button>
      </div>
    </nav>
  )
}
