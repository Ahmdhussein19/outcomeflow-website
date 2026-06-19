"use client"

import { useMemo } from "react"
import { Area, AreaChart, XAxis, YAxis } from "recharts"
import { ChartResponsiveContainer } from "@platform-kit/ui/chart-responsive-container"
import { cn } from "@platform-kit/lib/utils"

export interface CardMetricSparklinePoint {
  value: number
  /** Optional week label — auto-generated when omitted */
  period?: string
}

export type SparklineColorVariant = 1 | 2 | 3 | 4

/** Stable pseudo-random chart color from a metric label — primary stays on chart-1. */
export function sparklineColorForMetric(
  label: string,
  options?: { primary?: boolean }
): SparklineColorVariant {
  if (options?.primary) return 1

  const palette: SparklineColorVariant[] = [2, 3, 4]
  let hash = 0
  for (let i = 0; i < label.length; i++) {
    hash = (hash * 31 + label.charCodeAt(i)) >>> 0
  }
  return palette[hash % palette.length]!
}

function sparklineColorCss(variant: SparklineColorVariant) {
  return `var(--chart-${variant})`
}

interface CardMetricSparklineProps {
  data: CardMetricSparklinePoint[]
  className?: string
  /** 1 = primary accent. 2–4 = system chart palette. Default 1. */
  colorVariant?: SparklineColorVariant
}

function computeDomain(values: number[]): [number, number] {
  if (values.length === 0) return [0, 1]

  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min
  const pad = span === 0 ? Math.max(Math.abs(min) * 0.1, 1) : span * 0.14

  return [min - pad, max + pad]
}

function formatPeriodLabel(index: number, total: number) {
  const weeksAgo = total - 1 - index
  if (weeksAgo === 0) return "Now"
  if (weeksAgo === 3) return "−3w"
  if (weeksAgo === total - 1) return `−${weeksAgo}w`
  return ""
}

export function CardMetricSparkline({
  data,
  className,
  colorVariant = 1,
}: CardMetricSparklineProps) {
  const stroke = sparklineColorCss(colorVariant)
  const chartData = useMemo(
    () =>
      data.map((point, index) => ({
        ...point,
        index,
        period: point.period ?? formatPeriodLabel(index, data.length),
      })),
    [data]
  )

  const values = useMemo(() => data.map((point) => point.value), [data])
  const domain = useMemo(() => computeDomain(values), [values])
  const lastIndex = chartData.length - 1

  const axisTicks = useMemo(() => {
    if (chartData.length === 0) return []
    const first = chartData[0]
    const mid = chartData[Math.floor(chartData.length / 2)]
    const last = chartData[lastIndex]
    return [first, mid, last].filter(Boolean)
  }, [chartData, lastIndex])

  return (
    <div className={cn("min-w-0", className)}>
      <div className="h-14 w-full min-w-0">
        <ChartResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 6, right: 2, left: 2, bottom: 0 }}>
            <XAxis
              hide
              dataKey="index"
              type="number"
              domain={[0, Math.max(lastIndex, 1)]}
              padding={{ left: 4, right: 4 }}
            />
            <YAxis hide domain={domain} allowDataOverflow />
            <Area
              type="linear"
              dataKey="value"
              stroke={stroke}
              fill={stroke}
              fillOpacity={0.15}
              strokeWidth={1.5}
              isAnimationActive={false}
              baseValue={domain[0]}
              dot={(props) => {
                const { cx, cy, index } = props
                if (cx == null || cy == null || index !== lastIndex) return null
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={3}
                    fill={stroke}
                    stroke="var(--surface-header)"
                    strokeWidth={1.5}
                  />
                )
              }}
              activeDot={false}
            />
          </AreaChart>
        </ChartResponsiveContainer>
      </div>
      <div
        className="mt-1 flex items-center justify-between px-0.5 font-mono text-[9px] text-muted-foreground"
        aria-hidden
      >
        {axisTicks.map((point) => (
          <span key={point.index}>{point.period}</span>
        ))}
      </div>
    </div>
  )
}
