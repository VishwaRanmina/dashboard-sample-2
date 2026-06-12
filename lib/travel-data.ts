export type Destination = {
  rank: number
  country: string
  flag: string
  score: number
  tags: string[]
  /** Geographic coordinates in degrees */
  lat: number
  lng: number
}

export const destinations: Destination[] = [
  {
    rank: 1,
    country: "Malaysia",
    flag: "🇲🇾",
    score: 87,
    tags: ["Top OIC Destination", "Halal Certified Food", "Prayer Facilities"],
    lat: 4.21,
    lng: 101.98,
  },
  {
    rank: 2,
    country: "Türkiye",
    flag: "🇹🇷",
    score: 84,
    tags: ["Rich Heritage", "Halal Certified Food", "Family Friendly"],
    lat: 38.96,
    lng: 35.24,
  },
  {
    rank: 3,
    country: "Saudi Arabia",
    flag: "🇸🇦",
    score: 84,
    tags: ["Holy Sites", "Prayer Facilities", "Pilgrimage Hub"],
    lat: 23.89,
    lng: 45.08,
  },
  {
    rank: 4,
    country: "UAE",
    flag: "🇦🇪",
    score: 84,
    tags: ["Luxury Travel", "Halal Certified Food", "Modern Amenities"],
    lat: 23.42,
    lng: 53.85,
  },
  {
    rank: 5,
    country: "Indonesia",
    flag: "🇮🇩",
    score: 81,
    tags: ["Top OIC Destination", "Beach Resorts", "Prayer Facilities"],
    lat: -0.79,
    lng: 113.92,
  },
]

export type Stat = {
  value: number
  prefix?: string
  suffix: string
  label: string
  /** Short supporting context shown beneath the figure */
  note: string
}

export const heroStats: Record<"arrivals" | "arrivals2030" | "marketValue", Stat> = {
  arrivals: {
    value: 176,
    suffix: " Million",
    label: "Muslim Visitor Arrivals (2024)",
    note: "Up ~25% versus 2023",
  },
  arrivals2030: {
    value: 245,
    suffix: " Million",
    label: "Projected Arrivals by 2030",
    note: "Fastest-growing travel segment",
  },
  marketValue: {
    value: 230,
    prefix: "$",
    suffix: " Billion",
    label: "Projected Travel Spend by 2030",
    note: "≈ RM 977.6 billion in value",
  },
}

/** Source attribution for the figures above. */
export const dataSource = {
  label: "Mastercard-CrescentRating Global Muslim Travel Index (GMTI) 2025",
  destinationsNote: "GMTI 2025 ranked 153 destinations across the OIC and beyond.",
}

/** Growth trajectory of Muslim visitor arrivals (millions), grounded in GMTI figures. */
export const arrivalsTrend: { year: string; arrivals: number }[] = [
  { year: "2023", arrivals: 141 },
  { year: "2024", arrivals: 176 },
  { year: "2030", arrivals: 245 },
]
