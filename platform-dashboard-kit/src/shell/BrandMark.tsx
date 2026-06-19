import { cn } from "@platform-kit/lib/utils"

const BRAND_MARK_LIGHT_SRC = "/brand-mark-light.svg"
const BRAND_MARK_DARK_SRC = "/07-mark-white.svg"

const sizeClasses = {
  sm: "size-8",
  md: "size-11",
} as const

type BrandMarkProps = {
  size?: keyof typeof sizeClasses
  className?: string
}

export function BrandMark({ size = "sm", className }: BrandMarkProps) {
  const classes = cn("shrink-0 rounded-none object-contain", sizeClasses[size], className)

  return (
    <>
      <img src={BRAND_MARK_LIGHT_SRC} alt="Outcomeflow" className={cn(classes, "dark:hidden")} />
      <img
        src={BRAND_MARK_DARK_SRC}
        alt="Outcomeflow"
        className={cn(classes, "hidden dark:block")}
      />
    </>
  )
}
