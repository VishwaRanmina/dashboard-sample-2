"use client"

import { useState } from "react"
import {
  Award,
  UtensilsCrossed,
  MapPin,
  Sparkles,
  Building2,
  Landmark,
  Waves,
  Users,
  Plane,
} from "lucide-react"
import { destinations } from "@/lib/travel-data"
import { useCountUp } from "@/hooks/use-count-up"
import { cn } from "@/lib/utils"

const tagIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Top OIC Destination": Award,
  "Halal Certified Food": UtensilsCrossed,
  "Prayer Facilities": MapPin,
  "Rich Heritage": Sparkles,
  "Family Friendly": Users,
  "Holy Sites": Landmark,
  "Pilgrimage Hub": Plane,
  "Luxury Travel": Building2,
  "Modern Amenities": Building2,
  "Beach Resorts": Waves,
}

// Max possible GMTI score, used to scale the progress bars
const MAX_SCORE = 100

type RowProps = {
  destination: (typeof destinations)[number]
  index: number
  active: boolean
  onEnter: () => void
  onLeave: () => void
}

function DestinationRow({
  destination: d,
  index: i,
  active,
  onEnter,
  onLeave,
}: RowProps) {
  const { ref, value } = useCountUp(d.score, 1400)
  const display = Math.round(value)
  const pct = (value / MAX_SCORE) * 100

  return (
    <li
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cn(
        "glass glow-gold-hover group animate-fade-up cursor-pointer rounded-2xl p-4 transition-all duration-300 ease-out hover:scale-[1.02]",
        active && "glow-gold scale-[1.02]",
      )}
      style={{ animationDelay: `${300 + i * 90}ms` }}
    >
      <div className="flex items-center gap-4">
        <span className="text-gold-gradient w-8 shrink-0 text-2xl font-bold tabular-nums">
          {d.rank}
        </span>
        <span className="text-3xl leading-none" aria-hidden="true">
          {d.flag}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold text-foreground">
            {d.country}
          </p>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            GMTI Score
          </p>
        </div>
        <span
          ref={ref}
          className="text-gold-gradient text-3xl font-bold tabular-nums"
        >
          {display}
        </span>
      </div>

      {/* Animated gold progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-primary/10">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#d4af37,#f3e5ab)] shadow-[0_0_12px_rgba(243,229,171,0.5)]"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Hover-revealed tags */}
      <div
        className={cn(
          "grid transition-all duration-500 ease-out",
          active ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-wrap gap-2">
            {d.tags.map((tag) => {
              const Icon = tagIcons[tag] ?? Sparkles
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  <Icon className="size-3.5" />
                  {tag}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </li>
  )
}

export function DestinationsList() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <ul className="flex flex-col gap-3">
      {destinations.map((d, i) => (
        <DestinationRow
          key={d.country}
          destination={d}
          index={i}
          active={active === d.rank}
          onEnter={() => setActive(d.rank)}
          onLeave={() => setActive(null)}
        />
      ))}
    </ul>
  )
}
