"use client"

import { CalendarPlus, FileText, Plus, UserPlus, WalletCards } from "lucide-react"
import Link from "next/link"
import { CardPanel } from "@platform-kit/ui/card"
import { ROUTES } from "@platform-kit/config/routes"
import { cn } from "@platform-kit/lib/utils"

const actions = [
  {
    icon: UserPlus,
    label: "Create user",
    href: ROUTES.ADMIN_PROFILES_NEW,
    interactive: false,
  },
  {
    icon: Plus,
    label: "Manage programs",
    href: ROUTES.ADMIN_PROGRAMS,
    interactive: false,
  },
  {
    icon: FileText,
    label: "Review submissions",
    href: ROUTES.DASHBOARD_SUBMISSIONS,
    interactive: true,
  },
  {
    icon: CalendarPlus,
    label: "View sessions",
    href: ROUTES.DASHBOARD_SESSIONS,
    interactive: true,
  },
  {
    icon: WalletCards,
    label: "Process payments",
    href: ROUTES.DASHBOARD_PAYMENTS,
    interactive: true,
  },
]

export function QuickActionsPanel() {
  return (
    <CardPanel title="Quick actions" compact>
      <div className="divide-y divide-border-card">
        {actions.map(({ icon: Icon, label, href, interactive }) =>
          interactive ? (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-center gap-2 px-1 py-2 text-body-sm text-foreground/65 transition-colors hover:bg-surface-row-hover hover:text-foreground"
            >
              <Icon className="size-4 text-foreground/30" strokeWidth={1.5} />
              {label}
            </Link>
          ) : (
            <span
              key={href}
              aria-disabled
              className={cn(
                "flex min-h-11 cursor-not-allowed items-center gap-2 px-1 py-2 text-body-sm text-foreground/40"
              )}
            >
              <Icon className="size-4 text-foreground/20" strokeWidth={1.5} />
              {label}
            </span>
          )
        )}
      </div>
    </CardPanel>
  )
}
