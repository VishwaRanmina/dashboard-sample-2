"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useCountUp } from "@/hooks/use-count-up"
import type { Stat } from "@/lib/travel-data"

type StatCardProps = {
  stat: Stat
  icon: ReactNode
  featured?: boolean
  delay?: number
  className?: string
}

export function StatCard({
  stat,
  icon,
  featured = false,
  delay = 0,
  className,
}: StatCardProps) {
  const { ref, value } = useCountUp(stat.value)
  const display = Math.round(value)

  return (
    <div
      className={cn(
        "glass glow-gold glow-gold-hover group animate-fade-up relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-500 ease-out hover:scale-[1.02] sm:p-8",
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* shimmer accent */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(243,229,171,0.18),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {stat.label}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/60">
          {icon}
        </span>
      </div>

      <div className="mt-8">
        <span
          ref={ref}
          className={cn(
            "text-gold-gradient block font-semibold leading-none tracking-tight tabular-nums",
            featured
              ? "text-6xl sm:text-7xl lg:text-8xl"
              : "text-4xl sm:text-5xl",
          )}
        >
          {stat.prefix}
          {display}
          {stat.suffix}
        </span>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-primary/80">
          {stat.note}
        </p>
        {featured && (
          <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Global Muslim travel continues its record ascent, reshaping the
            world&apos;s halal-friendly tourism economy.
          </p>
        )}
      </div>
    </div>
  )
}
