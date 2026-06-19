import { Layers } from "lucide-react"
import { CardPanel } from "@platform-kit/ui/card"
import type { StartupSectorCount } from "@platform-kit/dashboard/types"

interface StartupSectorsSummaryProps {
  sectors: StartupSectorCount[]
}

export function StartupSectorsSummary({ sectors }: StartupSectorsSummaryProps) {
  const total = sectors.reduce((sum, item) => sum + item.count, 0)
  const ranked = [...sectors].sort((a, b) => b.count - a.count)

  return (
    <CardPanel title="Sector ranking" icon={Layers} compact>
      <div className="divide-y divide-border-card">
        {ranked.map((item, index) => {
          const share = total > 0 ? Math.round((item.count / total) * 100) : 0
          return (
            <div
              key={item.sector}
              className="flex min-h-11 items-center justify-between gap-3 px-1 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">{index + 1}</span>
                <span className="truncate text-body-sm text-foreground/80">{item.sector}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[11px] text-foreground">{item.count}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{share}%</span>
              </div>
            </div>
          )
        })}
      </div>
    </CardPanel>
  )
}
