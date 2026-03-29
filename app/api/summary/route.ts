import { NextResponse } from "next/server"

interface NewsItem {
  category: string
  risk: string
  region: string
}

function generateIndiaSummary(newsData: NewsItem[]): string {
  const indiaNews = newsData.filter(n => n.region === "india")
  const highRiskCount = indiaNews.filter(n => n.risk === "high").length
  const securityNews = indiaNews.filter(n => n.category === "security").length
  const economyNews = indiaNews.filter(n => n.category === "economy").length
  const environmentNews = indiaNews.filter(n => n.category === "environment").length
  
  let summary = "India shows "
  
  if (highRiskCount === 0) {
    summary += "stable conditions across most sectors. "
  } else if (highRiskCount <= 2) {
    summary += "moderate alert levels with isolated areas of concern. "
  } else {
    summary += "elevated alert status requiring close monitoring. "
  }
  
  if (economyNews > 0) {
    summary += "Economic indicators remain positive with continued growth in technology and manufacturing sectors. "
  }
  
  if (securityNews > 0) {
    summary += "Northern border regions show routine security operations. "
  }
  
  if (environmentNews > 0) {
    summary += "Environmental monitoring active with weather patterns being tracked in coastal areas. "
  }
  
  summary += "Diplomatic channels remain open with neighboring nations."
  
  return summary
}

function generateAsiaSummary(newsData: NewsItem[]): string {
  const asiaNews = newsData.filter(n => n.region === "asia")
  const highRiskCount = asiaNews.filter(n => n.risk === "high").length
  
  let summary = "Asia-Pacific region presents "
  
  if (highRiskCount === 0) {
    summary += "generally stable geopolitical environment. "
  } else if (highRiskCount <= 2) {
    summary += "mixed stability with specific flashpoints requiring attention. "
  } else {
    summary += "multiple areas of concern across the region. "
  }
  
  summary += "Trade relations between major economies continue to evolve. "
  summary += "Maritime activities in key straits being monitored by multiple stakeholders. "
  summary += "Regional cooperation frameworks showing steady engagement."
  
  return summary
}

function calculateAlertLevel(newsData: NewsItem[]): { level: "stable" | "watch" | "high-alert"; percentage: number } {
  const highRiskCount = newsData.filter(n => n.risk === "high").length
  const mediumRiskCount = newsData.filter(n => n.risk === "medium").length
  const total = newsData.length
  
  const riskScore = (highRiskCount * 3 + mediumRiskCount * 1) / total
  
  if (riskScore < 0.5) {
    return { level: "stable", percentage: Math.round((1 - riskScore / 3) * 100) }
  } else if (riskScore < 1.5) {
    return { level: "watch", percentage: Math.round(50 + (1.5 - riskScore) * 33) }
  } else {
    return { level: "high-alert", percentage: Math.round(Math.max(20, 100 - riskScore * 20)) }
  }
}

export async function GET() {
  try {
    // 🔥 Fetch real news from your own API
    const res = await fetch("http://localhost:3000/api/news")
    const json = await res.json()

    const newsData: NewsItem[] = json.data.map((item: any) => ({
      category: item.category,
      risk: item.risk,
      region: item.region
    }))

    // India + Asia split
    const indiaNews = newsData.filter(n => n.region === "india")
    const asiaNews = newsData.filter(n => n.region === "asia")

    const indiaAlert = calculateAlertLevel(indiaNews)
    const asiaAlert = calculateAlertLevel(asiaNews)

    return NextResponse.json({
      success: true,
      data: {
        india: {
          summary: generateIndiaSummary(newsData),
          alertLevel: indiaAlert.level,
          stabilityIndex: indiaAlert.percentage,
          lastUpdated: new Date().toISOString(),
          keyMetrics: {
            activeAlerts: indiaNews.filter(n => n.risk === "high").length,
            watchItems: indiaNews.filter(n => n.risk === "medium").length,
            stableAreas: indiaNews.filter(n => n.risk === "low").length
          }
        },
        asia: {
          summary: generateAsiaSummary(newsData),
          alertLevel: asiaAlert.level,
          stabilityIndex: asiaAlert.percentage,
          lastUpdated: new Date().toISOString(),
          keyMetrics: {
            activeAlerts: asiaNews.filter(n => n.risk === "high").length,
            watchItems: asiaNews.filter(n => n.risk === "medium").length,
            stableAreas: asiaNews.filter(n => n.risk === "low").length
          }
        },
        economicIndicators: {
          sensex: { value: 85234.67, change: 1.23, trend: "up" },
          nifty: { value: 25789.45, change: 0.98, trend: "up" },
          usdInr: { value: 83.45, change: -0.12, trend: "down" },
          crudeBrent: { value: 78.34, change: 0.45, trend: "up" }
        },
        environmentalAlerts: [
          { type: "Air Quality", location: "Delhi NCR", severity: "Severe", aqi: 412 },
          { type: "Cyclone Watch", location: "Bay of Bengal", severity: "Moderate", windSpeed: "45 km/h" }
        ]
      }
    })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false, error })
  }
}
