import {
  CheckCircle2,
  CreditCard,
  FileText,
  Inbox,
  XCircle,
} from "lucide-react"
import { CardPanel } from "@platform-kit/ui/card"
import { formatRelativeTime } from "@platform-kit/dashboard/data/mockDashboardData"
import type { DashboardActivity, DashboardActivityType } from "@platform-kit/dashboard/types"

interface RecentActivityFeedProps {
  activities: DashboardActivity[]
  limit?: number
}

function activityIcon(type: DashboardActivityType) {
  switch (type) {
    case "submission_created":
      return FileText
    case "submission_approved":
      return CheckCircle2
    case "submission_rejected":
      return XCircle
    case "session_completed":
      return CheckCircle2
    case "payment_processed":
      return CreditCard
    case "application_received":
      return Inbox
    default:
      return FileText
  }
}

function activityColor(type: DashboardActivityType) {
  switch (type) {
    case "submission_approved":
    case "session_completed":
    case "payment_processed":
      return "text-success"
    case "submission_rejected":
      return "text-error"
    case "submission_created":
    case "application_received":
      return "text-warning"
    default:
      return "text-muted-foreground"
  }
}

export function RecentActivityFeed({ activities, limit = 10 }: RecentActivityFeedProps) {
  const items = activities.slice(0, limit)

  return (
    <CardPanel title="Recent activity" icon={FileText} bleed badge={items.length || undefined}>
      {items.length === 0 ? (
        <div className="flex h-[200px] items-center justify-center">
          <p className="font-mono text-[11px] text-muted-foreground">No recent activity</p>
        </div>
      ) : (
        <div className="divide-y divide-border-card">
          {items.map((activity) => {
            const Icon = activityIcon(activity.activity_type)
            return (
              <div
                key={activity.id}
                className="flex min-h-12 items-start gap-3 px-4 py-3 hover:bg-surface-row-hover"
              >
                <Icon
                  className={`mt-0.5 size-4 shrink-0 ${activityColor(activity.activity_type)}`}
                  strokeWidth={1.5}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-body-sm text-foreground">{activity.description}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                    {activity.actor_name}
                    {activity.program_name ? ` · ${activity.program_name}` : ""}
                    {" · "}
                    {formatRelativeTime(activity.created_at)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </CardPanel>
  )
}
