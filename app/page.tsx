import { Globe2, TrendingUp, Users, BarChart3, MapPinned } from "lucide-react"
import { BackgroundOrbs } from "@/components/background-orbs"
import { StatCard } from "@/components/stat-card"
import { Globe } from "@/components/globe"
import { DestinationsChart } from "@/components/destinations-chart"
import { DestinationsList } from "@/components/destinations-list"
import { heroStats, dataSource } from "@/lib/travel-data"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <BackgroundOrbs />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="animate-fade-up flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="glass flex size-12 items-center justify-center rounded-2xl text-primary">
              <Globe2 className="size-6" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-primary">
                Global Insights
              </p>
              <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Muslim Travel Data
              </h1>
            </div>
          </div>
          <span className="glass w-fit rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            GMTI · 2025 Edition
          </span>
        </header>

        {/* Bento Grid */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
          {/* Featured hero stat */}
          <StatCard
            featured
            stat={heroStats.arrivals}
            icon={<Globe2 className="size-5" />}
            delay={100}
            className="lg:col-span-2"
          />

          {/* Market value */}
          <StatCard
            stat={heroStats.marketValue}
            icon={<TrendingUp className="size-5" />}
            delay={200}
          />

          {/* Interactive globe */}
          <article
            className="glass glow-gold animate-fade-up relative overflow-hidden rounded-3xl p-2 lg:col-span-1 lg:row-span-2"
            style={{ animationDelay: "300ms" }}
          >
            <div className="absolute left-6 top-6 z-10">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Live Map
              </p>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Top Destinations
              </h2>
            </div>
            <Globe />
            <p className="absolute bottom-5 left-0 right-0 text-center text-xs text-muted-foreground">
              Drag to rotate · arcs radiate from Malaysia
            </p>
          </article>

          {/* 2030 projected arrivals */}
          <StatCard
            stat={heroStats.arrivals2030}
            icon={<Users className="size-5" />}
            delay={350}
          />

          {/* Chart card */}
          <article
            className="glass glow-gold animate-fade-up rounded-3xl p-6 sm:p-8 lg:col-span-1"
            style={{ animationDelay: "400ms" }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <BarChart3 className="size-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Top 5 Destinations
                </h2>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  GMTI Score
                </p>
              </div>
            </div>
            <DestinationsChart />
          </article>
        </section>

        {/* Interactive list section */}
        <section className="mt-4 grid grid-cols-1 gap-4 sm:gap-5 lg:mt-5 lg:grid-cols-3">
          <div
            className="glass glow-gold animate-fade-up flex flex-col justify-center rounded-3xl p-6 sm:p-8"
            style={{ animationDelay: "350ms" }}
          >
            <span className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
              <MapPinned className="size-5" />
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-balance text-foreground">
              Where the world&apos;s Muslim travelers go
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              Hover over each destination to explore its standout
              halal-friendly offerings — from certified food to dedicated
              prayer facilities.
            </p>
          </div>

          <div className="lg:col-span-2">
            <DestinationsList />
          </div>
        </section>

        <footer className="animate-fade-up mt-10 text-center text-xs leading-relaxed text-muted-foreground">
          Source: {dataSource.label}.
          <br className="hidden sm:block" /> {dataSource.destinationsNote}
        </footer>
      </div>
    </main>
  )
}
