import {
  BarChart3,
  BrainCircuit,
  CalendarDays,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Shield,
  UserCog,
  UserRoundCog,
  type LucideIcon,
} from "lucide-react"
import { KIT_BASE_PATH, ROUTES } from "@platform-kit/config/routes"

export interface DemoNavItem {
  label: string
  icon: LucideIcon
  path: string
  interactive: boolean
}

export interface DemoNavSection {
  label: string
  items: DemoNavItem[]
}

function path(segment: string): string {
  return `${KIT_BASE_PATH}${segment}`
}

export const demoNavigation: DemoNavSection[] = [
  {
    label: "Workspace",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: ROUTES.DASHBOARD,
        interactive: true,
      },
    ],
  },
  {
    label: "Programs",
    items: [
      {
        label: "Programs",
        icon: FolderKanban,
        path: path("/programs"),
        interactive: false,
      },
    ],
  },
  {
    label: "People",
    items: [
      {
        label: "Sessions",
        icon: CalendarDays,
        path: path("/sessions"),
        interactive: false,
      },
      {
        label: "Trainers",
        icon: UserCog,
        path: path("/trainers"),
        interactive: false,
      },
    ],
  },
  {
    label: "Intelligence",
    items: [
      {
        label: "DD Intelligence",
        icon: BrainCircuit,
        path: path("/dd"),
        interactive: false,
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        label: "Admin",
        icon: Shield,
        path: path("/admin"),
        interactive: false,
      },
    ],
  },
  {
    label: "Platform",
    items: [
      {
        label: "Overview",
        icon: BarChart3,
        path: path("/platform"),
        interactive: false,
      },
      {
        label: "Tenants",
        icon: Globe,
        path: path("/platform/tenants"),
        interactive: false,
      },
      {
        label: "Users",
        icon: UserRoundCog,
        path: path("/platform/users"),
        interactive: false,
      },
    ],
  },
]

export const dashboardSubNavTabs = [
  { label: "Overview", href: ROUTES.DASHBOARD, exact: true },
  { label: "Submissions", href: ROUTES.DASHBOARD_SUBMISSIONS, exact: false },
  { label: "Sessions", href: ROUTES.DASHBOARD_SESSIONS, exact: false },
  { label: "Payments", href: ROUTES.DASHBOARD_PAYMENTS, exact: false },
] as const
