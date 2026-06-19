import { Badge } from "@platform-kit/ui/badge"
import { cn } from "@platform-kit/lib/utils"
import { formatDdValue } from "@platform-kit/badges/dd-utils"

const STATUS_CLASSES: Record<string, string> = {
  completed: "bg-success-subtle text-success",
  ready: "bg-success-subtle text-success",
  strong: "bg-success-subtle text-success",
  proceed: "bg-success-subtle text-success",
  exploratory: "bg-warning-subtle text-warning",
  confirmatory: "bg-warning-subtle text-warning",
  ic_review: "bg-warning-subtle text-warning",
  developing: "bg-warning-subtle text-warning",
  mixed: "bg-warning-subtle text-warning",
  in_progress: "bg-warning-subtle text-warning",
  critical: "bg-error-subtle text-error",
  high: "bg-error-subtle text-error",
  killed: "bg-error-subtle text-error",
  decline: "bg-error-subtle text-error",
  weak: "bg-error-subtle text-error",
  blocked: "bg-error-subtle text-error",
}

export function DdStatusBadge({ value, label }: { value: string; label?: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-sm border-0 font-mono text-[11px]",
        STATUS_CLASSES[value] ?? "bg-muted text-muted-foreground"
      )}
    >
      {label ?? formatDdValue(value)}
    </Badge>
  )
}
