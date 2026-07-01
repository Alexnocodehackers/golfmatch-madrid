import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const STAR = "polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)"

/** Eyebrow AJNA: versalitas serif con estrellita de acento. */
export function Eyebrow({
  children,
  className,
  star = true,
}: {
  children: ReactNode
  className?: string
  star?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-display text-[12px] font-normal uppercase tracking-[0.14em]",
        className,
      )}
    >
      {star && (
        <span
          aria-hidden
          className="size-[5px] shrink-0 bg-current"
          style={{ clipPath: STAR }}
        />
      )}
      {children}
    </span>
  )
}

/** Chip con hairline; en variante sage cuando encaja el hándicap. */
export function Chip({
  children,
  icon: Icon,
  sage,
}: {
  children: ReactNode
  icon?: LucideIcon
  sage?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-[5px] text-[11.5px] font-medium tracking-[0.02em]",
        sage
          ? "border-transparent bg-sage-light text-forest"
          : "border-line text-ink-soft",
      )}
    >
      {Icon && <Icon className="size-3" strokeWidth={1.6} />}
      {children}
    </span>
  )
}
