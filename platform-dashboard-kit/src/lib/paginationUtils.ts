export const DEFAULT_TABLE_PAGE_SIZE = 20

export const TABLE_PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

export interface TablePaginationState {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  pageSize?: number
  totalItems?: number
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]
}

export interface NormalizedPagination {
  currentPage: number
  totalPages: number
  pageSize: number
  totalItems?: number
  pageSizeOptions: number[]
  startItem: number
  endItem: number
  showRange: boolean
}

export type VisiblePageItem = number | "ellipsis"

export function formatCount(value: number): string {
  return new Intl.NumberFormat().format(value)
}

function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(Math.max(Math.floor(value), min), max)
}

function normalizePageSizeOptions(pageSize: number, options?: number[]): number[] {
  const source = options?.length ? options : [...TABLE_PAGE_SIZE_OPTIONS]
  const normalized = source
    .filter((option) => Number.isFinite(option) && option > 0)
    .map((option) => Math.floor(option))

  if (!normalized.includes(pageSize)) {
    normalized.push(pageSize)
  }

  return [...new Set(normalized)].sort((a, b) => a - b)
}

export function normalizePaginationDisplay(state: TablePaginationState): NormalizedPagination {
  const totalPages = clampInteger(state.totalPages, 1, Number.MAX_SAFE_INTEGER)
  const currentPage = clampInteger(state.currentPage, 1, totalPages)
  const pageSize = clampInteger(state.pageSize ?? 10, 1, 10_000)

  let totalItems: number | undefined
  if (state.totalItems != null && Number.isFinite(state.totalItems)) {
    totalItems = Math.max(0, Math.floor(state.totalItems))
  }

  const pageSizeOptions = normalizePageSizeOptions(pageSize, state.pageSizeOptions)

  const startItem =
    totalItems === 0 ? 0 : totalItems == null ? 0 : (currentPage - 1) * pageSize + 1
  const endItem =
    totalItems == null
      ? 0
      : totalItems === 0
        ? 0
        : Math.min(currentPage * pageSize, totalItems)

  return {
    currentPage,
    totalPages,
    pageSize,
    totalItems,
    pageSizeOptions,
    startItem,
    endItem,
    showRange: totalItems != null,
  }
}

export function getVisiblePages(currentPage: number, totalPages: number): VisiblePageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set<number>([
    1,
    totalPages,
    currentPage,
    currentPage - 1,
    currentPage + 1,
  ])

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)

  const result: VisiblePageItem[] = []
  for (let index = 0; index < sorted.length; index += 1) {
    const page = sorted[index]!
    const previous = sorted[index - 1]
    if (previous != null && page - previous > 1) {
      result.push("ellipsis")
    }
    result.push(page)
  }

  return result
}

export function shouldShowTablePagination(state: TablePaginationState): boolean {
  const { totalPages } = normalizePaginationDisplay(state)
  return totalPages > 1 || Boolean(state.onPageSizeChange)
}
