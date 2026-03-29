import { NextResponse } from "next/server"

// Keywords for risk classification
const HIGH_RISK_KEYWORDS = ["attack", "war", "conflict", "military", "terror", "bomb", "explosion", "strike", "invasion", "casualties"]
const MEDIUM_RISK_KEYWORDS = ["protest", "tension", "warning", "alert", "sanctions", "dispute", "unrest", "clashes"]

// City coordinates for mapping
const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  "Delhi": { lat: 28.6139, lng: 77.2090 },
  "Mumbai": { lat: 19.0760, lng: 72.8777 },
  "Chennai": { lat: 13.0827, lng: 80.2707 },
  "Kolkata": { lat: 22.5726, lng: 88.3639 },
  "Bangalore": { lat: 12.9716, lng: 77.5946 },
  "Hyderabad": { lat: 17.3850, lng: 78.4867 },
  "Ahmedabad": { lat: 23.0225, lng: 72.5714 },
  "Pune": { lat: 18.5204, lng: 73.8567 },
  "Jaipur": { lat: 26.9124, lng: 75.7873 },
  "Lucknow": { lat: 26.8467, lng: 80.9462 },
  "Islamabad": { lat: 33.6844, lng: 73.0479 },
  "Dhaka": { lat: 23.8103, lng: 90.4125 },
  "Kathmandu": { lat: 27.7172, lng: 85.3240 },
  "Colombo": { lat: 6.9271, lng: 79.8612 },
  "Beijing": { lat: 39.9042, lng: 116.4074 },
  "Tokyo": { lat: 35.6762, lng: 139.6503 },
  "Singapore": { lat: 1.3521, lng: 103.8198 },
  "Bangkok": { lat: 13.7563, lng: 100.5018 },
  "Jakarta": { lat: -6.2088, lng: 106.8456 },
  "Manila": { lat: 14.5995, lng: 120.9842 },
}

function classifyRisk(title: string, description: string): "low" | "medium" | "high" {
  const text = `${title} ${description}`.toLowerCase()
  
  if (HIGH_RISK_KEYWORDS.some(keyword => text.includes(keyword))) {
    return "high"
  }
  if (MEDIUM_RISK_KEYWORDS.some(keyword => text.includes(keyword))) {
    return "medium"
  }
  return "low"
}

function extractLocation(title: string, description: string): { city: string; coordinates: { lat: number; lng: number } } | null {
  const text = `${title} ${description}`
  
  for (const [city, coords] of Object.entries(CITY_COORDINATES)) {
    if (text.includes(city)) {
      return { city, coordinates: coords }
    }
  }
  
  // Default to random Indian city if no location found
  const indianCities = ["Delhi", "Mumbai", "Chennai", "Kolkata", "Bangalore"]
  const randomCity = indianCities[Math.floor(Math.random() * indianCities.length)]
  return { city: randomCity, coordinates: CITY_COORDINATES[randomCity] }
}

function assignCategory(title: string, description: string): "politics" | "economy" | "security" | "environment" {
  const text = `${title} ${description}`.toLowerCase()
  
  if (text.match(/economy|market|stock|trade|gdp|inflation|rupee|sensex|nifty|business|investment/)) {
    return "economy"
  }
  if (text.match(/military|defense|security|terror|police|border|army|navy|force/)) {
    return "security"
  }
  if (text.match(/climate|weather|flood|earthquake|pollution|environment|disaster|cyclone/)) {
    return "environment"
  }
  return "politics"
}

// Mock news data for India-first intelligence
const mockNewsData = [
  {
    title: "India-China Border Talks Resume in Delhi",
    description: "High-level diplomatic discussions continue regarding the LAC situation. Both nations express commitment to peaceful resolution.",
    source: "Ministry of External Affairs",
    region: "india"
  },
  {
    title: "Mumbai Stock Exchange Hits Record High",
    description: "Sensex crosses 85,000 mark as foreign institutional investors show renewed confidence in Indian markets.",
    source: "Economic Times",
    region: "india"
  },
  {
    title: "Cyclone Warning Issued for Chennai Coast",
    description: "IMD warns of potential cyclonic activity in Bay of Bengal. Coastal districts on high alert for next 48 hours.",
    source: "India Meteorological Dept",
    region: "india"
  },
  {
    title: "Delhi Air Quality Index Reaches Severe Level",
    description: "Capital witnesses AQI above 400 as winter pollution intensifies. Emergency measures being considered.",
    source: "CPCB",
    region: "india"
  },
  {
    title: "Bangalore Tech Summit Announces Major Investments",
    description: "Global tech giants commit $5 billion in new investments. Focus on AI and semiconductor manufacturing.",
    source: "Karnataka IT Dept",
    region: "india"
  },
  {
    title: "Security Forces Neutralize Threat in Kolkata",
    description: "Joint operation by state and central forces successfully conducted. Area secured and normalcy restored.",
    source: "Home Ministry",
    region: "india"
  },
  {
    title: "India-Pakistan Tension Rises Over Water Dispute",
    description: "Indus Waters Treaty discussions stalled as both nations present conflicting positions. International mediation sought.",
    source: "Reuters",
    region: "asia"
  },
  {
    title: "Japan-India Defense Agreement Strengthened",
    description: "Tokyo and Delhi sign enhanced defense cooperation pact focusing on maritime security in Indo-Pacific.",
    source: "Defense Ministry",
    region: "asia"
  },
  {
    title: "Hyderabad Pharma Sector Reports Export Growth",
    description: "Indian pharmaceutical exports show 15% growth. Generic drug manufacturers lead the surge.",
    source: "DGFT",
    region: "india"
  },
  {
    title: "China Military Activity Near Taiwan Strait",
    description: "PLA naval exercises continue in contested waters. Regional allies monitoring situation closely.",
    source: "AP News",
    region: "asia"
  },
  {
    title: "Lucknow Smart City Project Reaches Milestone",
    description: "Urban development initiative completes Phase 2. Digital infrastructure and sustainable transport enhanced.",
    source: "UP Govt",
    region: "india"
  },
  {
    title: "Bangladesh Protests Enter Third Week",
    description: "Dhaka witnesses continued demonstrations over economic policies. Regional stability concerns grow.",
    source: "BBC",
    region: "asia"
  },
  {
    title: "Jaipur Tourism Revenue Hits All-Time High",
    description: "Pink City records record tourist arrivals. Heritage conservation efforts show positive impact.",
    source: "Rajasthan Tourism",
    region: "india"
  },
  {
    title: "Singapore Trade Talks with India Progress",
    description: "Bilateral trade agreement negotiations advance. Focus on digital services and green technology.",
    source: "Commerce Ministry",
    region: "asia"
  },
  {
    title: "Pune Manufacturing Hub Expansion Approved",
    description: "Industrial corridor development gets green signal. Expected to create 50,000 new jobs.",
    source: "MIDC",
    region: "india"
  }
]

export async function GET() {
try {
  const res = await fetch(
    `https://newsapi.org/v2/everything?q=india OR delhi OR mumbai OR bangalore&language=en&sortBy=publishedAt&pageSize=15&apiKey=${process.env.NEWS_API_KEY}`
  )

  const json = await res.json()
  const now = new Date()

  const news = json.articles.map((item: any, index: number) => {
    const title = item.title || ""
    const description = item.description || ""

    const risk = classifyRisk(title, description)
    const location = extractLocation(title, description)
    const category = assignCategory(title, description)

    const timestamp = new Date(item.publishedAt || now)

    return {
      id: `news-${index + 1}`,
      title,
      description,
      source: item.source?.name || "Unknown",
      category,
      risk,
      region: "asia",
      location: location?.city || "Unknown",
      coordinates: location?.coordinates || { lat: 20.5937, lng: 78.9629 },
      timestamp: timestamp.toISOString(),
      timeAgo: getTimeAgo(timestamp)
    }
  })

  return NextResponse.json({
    success: true,
    count: news.length,
    data: news
  })

} catch (error) {
  console.error(error)
  return NextResponse.json({ success: false, error })
}
}

function getTimeAgo(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  
  if (diffMins < 60) {
    return `${diffMins}m ago`
  }
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) {
    return `${diffHours}h ago`
  }
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}
