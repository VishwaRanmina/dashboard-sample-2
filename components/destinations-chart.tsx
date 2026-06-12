"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { destinations } from "@/lib/travel-data"

const data = destinations.map((d) => ({
  name: d.country,
  score: d.score,
}))

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload || payload.length === 0) return null
  return (
    <div className="glass glow-gold rounded-xl px-4 py-3">
      <p className="text-sm font-semibold text-foreground">{label}</p>
      <p className="text-gold-gradient text-2xl font-bold leading-tight">
        {payload[0].value}
      </p>
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
        GMTI Score
      </p>
    </div>
  )
}

export function DestinationsChart() {
  return (
    <div className="h-[340px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 16, right: 8, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="goldBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f3e5ab" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(243,229,171,0.08)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "rgba(243,229,171,0.06)" }}
          />
          <Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={64}>
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill="url(#goldBar)"
                style={{
                  filter:
                    "drop-shadow(0 0 12px rgba(212,175,55,0.45))",
                  transition: "filter 0.3s ease",
                }}
                className="hover:[filter:drop-shadow(0_0_22px_rgba(243,229,171,0.8))]"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
