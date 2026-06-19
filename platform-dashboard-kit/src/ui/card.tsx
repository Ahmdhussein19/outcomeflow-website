"use client"

import type { LucideIcon } from "lucide-react"
import { ArrowRight, Info, MoreHorizontal, TrendingDown, TrendingUp } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"
import Link from "next/link"
import { Button } from "@platform-kit/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@platform-kit/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@platform-kit/ui/tooltip"
import { cn } from "@platform-kit/lib/utils"

function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-lg border border-border-card bg-card p-4 shadow-[var(--shadow-card)] shadow-inner-subtle",
        className
      )}
      {...props}
    />
  )
}

interface CardHeaderProps extends ComponentProps<"div"> {
  icon?: LucideIcon
  title?: string
  badge?: string | number
  actions?: ReactNode
}

function CardHeader({
  icon,
  title,
  badge,
  actions,
  className,
  children,
  ...props
}: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex min-h-6 items-center justify-between gap-3", className)}
      {...props}
    >
      {title ? (
        <>
          <CardHeaderLeading icon={icon} title={title} badge={badge} />
          {actions ? <CardHeaderActions>{actions}</CardHeaderActions> : null}
        </>
      ) : (
        children
      )}
    </div>
  )
}

interface CardHeaderLeadingProps extends ComponentProps<"div"> {
  icon?: LucideIcon
  title: string
  badge?: string | number
}

function CardHeaderLeading({
  icon: Icon,
  title,
  badge,
  className,
  ...props
}: CardHeaderLeadingProps) {
  return (
    <div
      data-slot="card-header-leading"
      className={cn("flex min-w-0 items-center gap-2", className)}
      {...props}
    >
      {Icon ? (
        <Icon size={14} strokeWidth={1.5} className="shrink-0 text-foreground/30" aria-hidden />
      ) : null}
      <h3 className="truncate text-body-sm font-normal text-muted-foreground">{title}</h3>
      {badge != null ? <CardBadge>{badge}</CardBadge> : null}
    </div>
  )
}

function CardHeaderActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header-actions"
      className={cn("flex shrink-0 items-center gap-1", className)}
      {...props}
    />
  )
}

export interface CardHeaderMenuItem {
  label: string
  onClick?: () => void
  variant?: "default" | "destructive"
  disabled?: boolean
}

function CardHeaderMenu({ items }: { items: CardHeaderMenuItem[] }) {
  if (items.length === 0) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Card options">
          <MoreHorizontal size={16} strokeWidth={1.5} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            variant={item.variant}
            disabled={item.disabled}
            onClick={item.onClick}
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function CardBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="card-badge"
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-sm border border-border-card bg-surface-button px-1.5 py-0.5 font-mono text-[11px] text-foreground/60",
        className
      )}
      {...props}
    />
  )
}

function CardBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-body"
      className={cn("mt-3 min-w-0", className)}
      {...props}
    />
  )
}

function CardHeaderSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header-section"
      className={cn("shrink-0 bg-background px-4 py-1.5", className)}
      {...props}
    />
  )
}

interface CardInsetProps extends ComponentProps<"div"> {
  /** Flush sections sit edge-to-edge inside the shell — use with `Card className="overflow-hidden p-0"`. */
  flush?: boolean
}

function CardInset({ flush = false, className, ...props }: CardInsetProps) {
  return (
    <div
      data-slot="card-inset"
      data-flush={flush ? "true" : undefined}
      className={cn(
        flush
          ? "border-t border-border-card bg-surface-header p-0 shadow-inner-subtle"
          : "mt-3 rounded-lg border border-border-card bg-surface-header p-3 shadow-inner-subtle",
        className
      )}
      {...props}
    />
  )
}

function CardInsetContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-inset-content"
      className={cn("flex flex-col gap-4 p-4", className)}
      {...props}
    />
  )
}

interface CardSummaryProps extends ComponentProps<"div"> {
  header: ReactNode
  /** Stretch the shell to fill a grid/flex parent — use for equal-height KPI tiles only. */
  fill?: boolean
}

/** Default dashboard card shell — padded header + flush inner section (V1/V2/V3). */
function CardSummary({ header, fill = false, className, children, ...props }: CardSummaryProps) {
  return (
    <Card
      className={cn(
        "flex flex-col overflow-hidden bg-surface-header p-0",
        fill && "h-full",
        className
      )}
      {...props}
    >
      <CardHeaderSection>{header}</CardHeaderSection>
      <CardInset flush className={cn(fill && "flex min-h-0 flex-1 flex-col")}>{children}</CardInset>
    </Card>
  )
}

interface CardMetricCardProps extends ComponentProps<"div"> {
  header: ReactNode
}

/** V1/V2 dual-metric card — default shell with a two-column metric grid in the flush inner section. */
function CardMetricCard({ header, className, children, ...props }: CardMetricCardProps) {
  return (
    <CardSummary fill header={header} className={className} {...props}>
      <CardMetricGrid>{children}</CardMetricGrid>
    </CardSummary>
  )
}

interface CardPanelProps extends ComponentProps<"div"> {
  title: string
  icon?: LucideIcon
  badge?: string | number
  actions?: ReactNode
  contentClassName?: string
  /** Short note rendered above bleed table content — matches `DataTable` description styling. */
  description?: ReactNode
  /** Tighter inset for nav lists and selectors (`p-2`, `gap-0.5`). */
  compact?: boolean
  /** Remove inset padding so tables/lists can bleed to the inner section edges. */
  bleed?: boolean
}

/** V3 plain content panel — title/toolbar + arbitrary body (tables, lists, forms, charts). */
function CardPanel({
  title,
  icon,
  badge,
  actions,
  contentClassName,
  description,
  compact = false,
  bleed = false,
  className,
  children,
  ...props
}: CardPanelProps) {
  return (
    <CardSummary
      header={<CardHeader icon={icon} title={title} badge={badge} actions={actions} />}
      className={className}
      {...props}
    >
      <CardInsetContent
        className={cn(
          bleed && "gap-0 p-0",
          compact && !bleed && "gap-0.5 p-2",
          contentClassName
        )}
      >
        {description ? (
          <p className="border-b border-border-card px-4 py-3 font-mono text-[11px] text-foreground/60">
            {description}
          </p>
        ) : null}
        {bleed ? <div className={cardInsetBleed()}>{children}</div> : children}
      </CardInsetContent>
    </CardSummary>
  )
}

function cardInsetBleed(className?: string) {
  return cn("min-w-0 flex-1", className)
}

interface CardInsetHeaderProps extends ComponentProps<"div"> {
  title: string
  info?: ReactNode
  actions?: ReactNode
}

function CardInsetHeader({ title, info, actions, className, ...props }: CardInsetHeaderProps) {
  return (
    <div
      data-slot="card-inset-header"
      className={cn("mb-4 flex items-center justify-between gap-3", className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="truncate text-body-sm text-foreground">{title}</span>
        {info}
      </div>
      {actions ? (
        <div className="flex shrink-0 items-center gap-1">{actions}</div>
      ) : null}
    </div>
  )
}

function CardInsetSplit({
  leading,
  children,
  className,
}: {
  leading: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="card-inset-split"
      className={cn("flex flex-col gap-4 sm:flex-row sm:items-center", className)}
    >
      <div className="shrink-0">{leading}</div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

function CardMetricGrid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-metric-grid"
      className={cn(
        "grid min-h-full flex-1 grid-cols-1 divide-y divide-border-card sm:grid-cols-2 sm:divide-x sm:divide-y-0",
        className
      )}
      {...props}
    />
  )
}

function CardMetricInfo({ label }: { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="inline-flex shrink-0 text-foreground/30 transition-colors hover:text-foreground/60"
          aria-label={label}
        >
          <Info size={12} strokeWidth={1.5} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs text-xs">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

interface CardMetricTrendProps {
  direction: "up" | "down"
  label: string
  className?: string
}

function CardMetricTrend({ direction, label, className }: CardMetricTrendProps) {
  const Icon = direction === "up" ? TrendingUp : TrendingDown

  return (
    <span
      data-slot="card-metric-trend"
      className={cn(
        "inline-flex items-center gap-0.5 font-mono text-[11px]",
        direction === "up" ? "text-success" : "text-down",
        className
      )}
    >
      <Icon size={12} strokeWidth={1.5} aria-hidden />
      {label}
    </span>
  )
}

interface CardMetricCellProps extends ComponentProps<"div"> {
  label: string
  info?: ReactNode
  value: ReactNode
  trend?: CardMetricTrendProps
  chart?: ReactNode
}

function CardMetricCell({
  label,
  info,
  value,
  trend,
  chart,
  className,
  ...props
}: CardMetricCellProps) {
  return (
    <div
      data-slot="card-metric-cell"
      className={cn("flex min-h-0 min-w-0 flex-col p-4", className)}
      {...props}
    >
      <div className="flex items-center gap-1">
        <span className="font-mono text-[11px] text-foreground/60">{label}</span>
        {info}
      </div>
      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-[18px] font-medium text-foreground">{value}</span>
        {trend ? <CardMetricTrend {...trend} /> : null}
      </div>
      {chart ? <div className="mt-3 min-w-0 flex-1">{chart}</div> : null}
    </div>
  )
}

function CardSummaryRing({
  value,
  className,
}: {
  value: ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="card-summary-ring"
      className={cn(
        "flex size-28 items-center justify-center rounded-full border-[3px] border-border-field bg-surface-icon font-mono text-[18px] font-medium text-foreground",
        className
      )}
    >
      {value}
    </div>
  )
}

interface CardHeaderLinkProps {
  href: string
  label?: string
  className?: string
}

function CardHeaderLink({ href, label = "Open", className }: CardHeaderLinkProps) {
  return (
    <Button variant="ghost" size="icon-sm" className={className} asChild>
      <Link href={href} aria-label={label}>
        <ArrowRight size={16} strokeWidth={1.5} />
      </Link>
    </Button>
  )
}

export {
  Card,
  CardBadge,
  CardBody,
  CardHeader,
  CardHeaderActions,
  CardHeaderLeading,
  CardHeaderLink,
  CardHeaderMenu,
  CardHeaderSection,
  CardInset,
  CardInsetContent,
  CardInsetHeader,
  CardInsetSplit,
  CardMetricCard,
  CardMetricCell,
  CardMetricGrid,
  CardMetricInfo,
  CardMetricTrend,
  CardPanel,
  CardSummary,
  CardSummaryRing,
  cardInsetBleed,
}

