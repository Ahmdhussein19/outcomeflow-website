import * as React from "react"
import { Search } from "lucide-react"
import { Input } from "@platform-kit/ui/input"
import { useDebouncedValue } from "@platform-kit/hooks/useDebouncedValue"
import { cn } from "@platform-kit/lib/utils"

export const SEARCH_BAR_DEBOUNCE_MS = 300

interface SearchBarProps
  extends Omit<React.ComponentProps<typeof Input>, "type" | "value" | "defaultValue" | "onChange"> {
  containerClassName?: string
  /** Initial input text */
  defaultValue?: string
  /** Sync input when this value changes externally (e.g. clear filters). Do not echo live typing back. */
  value?: string
  /** Fired after debounce with the trimmed query */
  onSearchChange?: (value: string) => void
  debounceMs?: number
}

export function SearchBar({
  className,
  containerClassName,
  defaultValue = "",
  value,
  onSearchChange,
  debounceMs = SEARCH_BAR_DEBOUNCE_MS,
  onKeyDown,
  ...props
}: SearchBarProps) {
  const [draft, setDraft] = React.useState(defaultValue)
  const lastEmittedRef = React.useRef(value ?? defaultValue)
  const debouncedQuery = useDebouncedValue(draft.trim(), debounceMs)
  const isPending = draft.trim() !== debouncedQuery

  React.useEffect(() => {
    if (value === undefined) return
    if (value !== lastEmittedRef.current) {
      setDraft(value)
      lastEmittedRef.current = value
    }
  }, [value])

  React.useEffect(() => {
    if (!onSearchChange) return
    if (debouncedQuery === lastEmittedRef.current) return
    lastEmittedRef.current = debouncedQuery
    onSearchChange(debouncedQuery)
  }, [debouncedQuery, onSearchChange])

  return (
    <div className={cn("group/search relative", containerClassName)}>
      <Search
        size={16}
        strokeWidth={1.5}
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within/search:text-ring",
          isPending && "opacity-80"
        )}
      />
      <Input
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.preventDefault()
          onKeyDown?.(event)
        }}
        aria-busy={isPending}
        className={cn(
          "h-8 rounded-sm border-border-field bg-surface-field px-3 pl-9 text-sm shadow-inner-subtle transition-opacity duration-150 focus-visible:caret-ring dark:bg-surface-field",
          isPending && "opacity-80",
          className
        )}
        {...props}
      />
    </div>
  )
}
