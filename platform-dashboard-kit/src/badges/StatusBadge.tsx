export function StatusBadge({ value }: { value: string }) {
  const normalized = value.replace(/_/g, " ")
  const color =
    value === "active" || value === "approved" || value === "processed" || value === "completed"
      ? "text-success"
      : value === "rejected" || value === "failed" || value === "cancelled"
        ? "text-error"
        : value === "pending" || value === "submitted" || value === "under_review"
          ? "text-warning"
          : "text-foreground/60"
  return <span className={`font-mono text-[11px] capitalize ${color}`}>{normalized}</span>
}
