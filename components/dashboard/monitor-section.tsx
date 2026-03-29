"use client"
import { useWeather } from "@/hooks/useWeather"
import { useMarket } from "@/hooks/useMarket"
import { useState } from "react"
import {
  Shield,
  Globe,
  TrendingUp,
  Bitcoin,
  Cpu,
  Activity,
  Play,
  ExternalLink,
  AlertTriangle,
  Radio,
  Plane,
  Ship,
  Satellite,
  MapPin,
  Eye,
  ChevronDown,
  Search,
  Clock,
  Thermometer,
  Cloud,
  Zap,
  Home,
  Rocket,
  Anchor,
  Target,
  Ban,
  Atom,
  MessageCircle,
  Hash,
  Facebook,
  Send,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Brain,
  Briefcase,
  Layers,
  BarChart3,
  AlertCircle,
  Newspaper,
  Database,
  Bot,
  Sparkles,
  Building2,
  Network
} from "lucide-react"
import { cn } from "@/lib/utils"

type TabType = "general" | "intel" | "regional" | "market" | "crypto" | "tech" | "monitor"

interface LiveCam {
  id: string
  title: string
  location: string
  youtubeId: string
  viewers: string
  isLive: boolean
}

interface NewsChannel {
  id: string
  name: string
  youtubeId: string
  language: string
}

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: "general", label: "General", icon: <Home className="w-4 h-4" /> },
  { id: "intel", label: "Intel", icon: <Shield className="w-4 h-4" /> },
  { id: "regional", label: "Regional", icon: <Globe className="w-4 h-4" /> },
  { id: "market", label: "Market", icon: <TrendingUp className="w-4 h-4" /> },
  { id: "crypto", label: "Crypto", icon: <Bitcoin className="w-4 h-4" /> },
  { id: "tech", label: "Tech", icon: <Cpu className="w-4 h-4" /> },
  { id: "monitor", label: "Monitor", icon: <Activity className="w-4 h-4" /> },
]

// News Channels
const newsChannels: NewsChannel[] = [
  { id: "1", name: "NDTV 24x7", youtubeId: "ib2A8yN6NnU", language: "English" },
  { id: "2", name: "India Today", youtubeId: "b1VLmAg67-s", language: "English" },
  { id: "3", name: "Republic TV", youtubeId: "LLVgFf7iv98", language: "English" },
  { id: "4", name: "Times Now", youtubeId: "7qq-rZTFlNc", language: "English" },
  { id: "5", name: "Aaj Tak", youtubeId: "Nq2wYlWFucg", language: "Hindi" },
  { id: "6", name: "ABP News", youtubeId: "GO8lGSqd4uY", language: "Hindi" },
  { id: "7", name: "Zee News", youtubeId: "Iixmny9LJDw", language: "Hindi" },
  { id: "8", name: "TV9 Bharatvarsh", youtubeId: "ow8846Okss8", language: "Hindi" },
]

// Live cams data
const liveCams: LiveCam[] = [
  { id: "1", title: "Times Square", location: "Times Square", youtubeId: "rnXIjl_Rzy4", viewers: "2.4K", isLive: true },
  { id: "2", title: "Israel", location: "Israel", youtubeId: "KSwPNkzEgxg", viewers: "1.8K", isLive: true },
  { id: "3", title: "Ireland", location: "Ireland", youtubeId: "3nyPER2kzqk", viewers: "1.2K", isLive: true },
  { id: "4", title: "Canada", location: "alberta", youtubeId: "_0wPODlF9wU", viewers: "980", isLive: true },
  { id: "5", title: "Washington", location: "Washington", youtubeId: "TmtVbezZaqg", viewers: "1.5K", isLive: true },
  { id: "6", title: "Japan", location: "Japan", youtubeId: "dfVK7ld38Ys", viewers: "870", isLive: true },
]

// AI Insights
const aiInsights = [
  { type: "alert", message: "Unusual traffic patterns detected near Indo-China border", confidence: 94 },
  { type: "prediction", message: "Monsoon arrival expected 3 days early in Western coast", confidence: 87 },
  { type: "trend", message: "Social media sentiment shift detected regarding policy changes", confidence: 82 },
  { type: "analysis", message: "Economic indicators suggest Q3 growth projection revision", confidence: 79 },
]

// Top Headlines
const topHeadlines = [
  { id: "1", title: "India-China talks resume at LAC hotspot regions", source: "MEA", time: "5m", priority: "high" },
  { id: "2", title: "Naval exercises begin in Bay of Bengal with allied forces", source: "MoD", time: "12m", priority: "high" },
  { id: "3", title: "New defense procurement deal signed with France", source: "Defense", time: "28m", priority: "medium" },
  { id: "4", title: "Cybersecurity advisory issued for critical infrastructure", source: "CERT-In", time: "45m", priority: "critical" },
  { id: "5", title: "Trade delegation visits to boost bilateral ties", source: "Commerce", time: "1h", priority: "low" },
]

// Intelligence categories
const intelCategories = [
  {
    id: "military",
    name: "Military",
    icon: Target,
    color: "text-red-400",
    headlines: [
      { title: "Troop movements detected in northern sector", source: "OSINT", url: "#" },
      { title: "New missile defense system test scheduled", source: "MoD", url: "#" },
      { title: "Joint military exercises with Quad nations", source: "Defense", url: "#" },
    ]
  },
  {
    id: "cyber",
    name: "Cyber",
    icon: Network,
    color: "text-cyan-400",
    headlines: [
      { title: "State-sponsored attack on power grid thwarted", source: "CERT-In", url: "#" },
      { title: "New malware strain targeting banking systems", source: "RBI", url: "#" },
      { title: "Cyber defense collaboration with US announced", source: "MeitY", url: "#" },
    ]
  },
  {
    id: "nuclear",
    name: "Nuclear",
    icon: Atom,
    color: "text-yellow-400",
    headlines: [
      { title: "IAEA inspection completed at civilian facilities", source: "DAE", url: "#" },
      { title: "New nuclear submarine enters service", source: "Navy", url: "#" },
      { title: "Nuclear energy expansion plans announced", source: "NPCIL", url: "#" },
    ]
  },
  {
    id: "sanctions",
    name: "Sanctions",
    icon: Ban,
    color: "text-orange-400",
    headlines: [
      { title: "New sanctions on hostile entities announced", source: "MEA", url: "#" },
      { title: "Trade restrictions impact assessment released", source: "Commerce", url: "#" },
      { title: "Financial compliance guidelines updated", source: "RBI", url: "#" },
    ]
  },
  {
    id: "maritime",
    name: "Maritime",
    icon: Anchor,
    color: "text-blue-400",
    headlines: [
      { title: "Unusual vessel activity in Arabian Sea", source: "Navy", url: "#" },
      { title: "Port security enhanced at major harbors", source: "Ports", url: "#" },
      { title: "Anti-piracy operations resume in Indian Ocean", source: "Coast Guard", url: "#" },
    ]
  },
]

// Social media feeds
const socialFeeds = {
  telegram: [
    { channel: "@IntelBrief", message: "Breaking: Satellite imagery confirms new installations at disputed territory", time: "3m" },
    { channel: "@DefenseAlert", message: "Naval fleet repositioning observed in strategic waterway", time: "8m" },
    { channel: "@CyberWatch", message: "New vulnerability disclosed affecting critical infrastructure", time: "15m" },
  ],
  twitter: [
    { hashtag: "#IndiaDefense", tweets: "12.4K", trending: true },
    { hashtag: "#BorderWatch", tweets: "8.7K", trending: true },
    { hashtag: "#CyberSecurity", tweets: "5.2K", trending: false },
    { hashtag: "#MaritimeIntel", tweets: "3.1K", trending: false },
  ],
  facebook: [
    { page: "Defense Ministry", post: "Successful completion of military exercise", likes: "45K", time: "1h" },
    { page: "MEA India", post: "Bilateral talks conclude with positive outcomes", likes: "32K", time: "2h" },
  ]
}

// Indian States for Regional
const indianStates = [
  "Chhattisgarh", "Delhi", "Karnataka", "Maharashtra", "Tamil Nadu", "Gujarat",
  "Rajasthan", "West Bengal", "Uttar Pradesh", "Madhya Pradesh", "Kerala", "Punjab"
]

// State news data
const stateNews: Record<string, Array<{ title: string; time: string; category: string }>> = {
  "Chhattisgarh": [
    { title: "Anti-Naxal operations intensified in Bastar region", time: "15m", category: "security" },
    { title: "New mining project approved for tribal areas", time: "1h", category: "economy" },
    { title: "Healthcare infrastructure expansion announced", time: "2h", category: "social" },
  ],
  "Delhi": [
    { title: "Air quality index reaches severe category", time: "10m", category: "environment" },
    { title: "Metro expansion Phase 4 progress update", time: "30m", category: "infrastructure" },
    { title: "Security heightened for upcoming summit", time: "45m", category: "security" },
  ],
  "Karnataka": [
    { title: "Tech hub expansion plans in Bangalore", time: "20m", category: "tech" },
    { title: "Water crisis management measures announced", time: "1h", category: "environment" },
    { title: "Defense corridor development update", time: "3h", category: "defense" },
  ],
  "Maharashtra": [
    { title: "Mumbai coastal road project nearing completion", time: "25m", category: "infrastructure" },
    { title: "Industrial output shows 8% growth", time: "1h", category: "economy" },
    { title: "Port security protocols enhanced", time: "2h", category: "security" },
  ],
  "Tamil Nadu": [
    { title: "Chennai auto industry expansion", time: "30m", category: "economy" },
    { title: "Coastal surveillance upgraded", time: "1h", category: "security" },
    { title: "New semiconductor plant announced", time: "2h", category: "tech" },
  ],
  "Gujarat": [
    { title: "GIFT City infrastructure milestone", time: "15m", category: "economy" },
    { title: "Renewable energy targets exceeded", time: "45m", category: "environment" },
    { title: "Port capacity expansion completed", time: "2h", category: "infrastructure" },
  ],
}

// Market data
const marketIndices = [
  { name: "Sensex", value: "82,345.67", change: "+1.24%", trend: "up" },
  { name: "Nifty 50", value: "24,890.45", change: "+0.98%", trend: "up" },
  { name: "Bank Nifty", value: "52,123.45", change: "+1.12%", trend: "up" },
  { name: "Nifty IT", value: "38,456.78", change: "-0.34%", trend: "down" },
]

const commodities = [
  { name: "Gold", value: "₹71,234", change: "+0.56%", trend: "up" },
  { name: "Silver", value: "₹84,567", change: "+1.23%", trend: "up" },
  { name: "Crude Oil", value: "$78.45", change: "-1.34%", trend: "down" },
  { name: "Natural Gas", value: "$2.34", change: "-0.89%", trend: "down" },
  { name: "Copper", value: "$9,234", change: "+0.45%", trend: "up" },
  { name: "Wheat", value: "₹2,345", change: "-0.23%", trend: "down" },
]

const sectorHeatmap = [
  { sector: "Banking", change: "+1.8%", color: "bg-emerald-500" },
  { sector: "IT", change: "-0.5%", color: "bg-red-400" },
  { sector: "Pharma", change: "+0.9%", color: "bg-emerald-400" },
  { sector: "Auto", change: "+1.2%", color: "bg-emerald-500" },
  { sector: "FMCG", change: "+0.3%", color: "bg-emerald-300" },
  { sector: "Metals", change: "-1.2%", color: "bg-red-500" },
  { sector: "Realty", change: "+2.1%", color: "bg-emerald-600" },
  { sector: "Energy", change: "-0.8%", color: "bg-red-400" },
  { sector: "Infra", change: "+0.6%", color: "bg-emerald-400" },
  { sector: "Media", change: "-0.2%", color: "bg-red-300" },
]

const marketRadar = [
  { indicator: "FII Flow", value: "-₹2,345 Cr", sentiment: "bearish" },
  { indicator: "DII Flow", value: "+₹1,890 Cr", sentiment: "bullish" },
  { indicator: "VIX", value: "14.56", sentiment: "neutral" },
  { indicator: "Put/Call", value: "0.87", sentiment: "bullish" },
]

const economicWarfare = [
  { title: "Tariff negotiations impact steel sector outlook", time: "12m" },
  { title: "Currency intervention concerns from trading partners", time: "30m" },
  { title: "Supply chain diversification affecting tech imports", time: "1h" },
  { title: "New trade barriers may affect pharma exports", time: "2h" },
]

// Crypto data
const btcEtfData = [
  { name: "BlackRock IBIT", aum: "$18.2B", flow: "+$234M", price: "$67,234" },
  { name: "Fidelity FBTC", aum: "$9.8B", flow: "+$89M", price: "$67,198" },
  { name: "Grayscale GBTC", aum: "$19.4B", flow: "-$123M", price: "$67,156" },
  { name: "ARK 21Shares", aum: "$2.3B", flow: "+$45M", price: "$67,212" },
]

const stablecoins = [
  { name: "USDT", marketCap: "$112B", volume: "$45B", peg: "1.0001" },
  { name: "USDC", marketCap: "$34B", volume: "$8.2B", peg: "0.9999" },
  { name: "DAI", marketCap: "$5.2B", volume: "$345M", peg: "1.0002" },
]

const layoffsTracker = [
  { company: "Tech Giant A", count: "1,200", sector: "Cloud", date: "This week" },
  { company: "Fintech B", count: "450", sector: "Payments", date: "Yesterday" },
  { company: "Crypto Exchange C", count: "230", sector: "Exchange", date: "Today" },
]

const aiMlNews = [
  { title: "New AI regulation framework proposed by EU", source: "Reuters", time: "15m" },
  { title: "Major tech company announces AGI research breakthrough", source: "TechCrunch", time: "1h" },
  { title: "AI chip shortage expected to ease by Q3", source: "Bloomberg", time: "2h" },
  { title: "Open-source LLM surpasses commercial models", source: "ArXiv", time: "3h" },
]

// Tech data
const techReadinessIndex = [
  { country: "USA", score: 94.2, rank: 1, change: 0 },
  { country: "China", score: 89.7, rank: 2, change: 1 },
  { country: "Japan", score: 87.3, rank: 3, change: -1 },
  { country: "South Korea", score: 86.8, rank: 4, change: 0 },
  { country: "Germany", score: 84.5, rank: 5, change: 1 },
  { country: "India", score: 72.4, rank: 12, change: 2 },
  { country: "Israel", score: 82.1, rank: 7, change: 0 },
  { country: "Singapore", score: 85.9, rank: 6, change: -1 },
]

const satelliteTrackers = [
  { name: "ISS", altitude: "408 km", velocity: "7.66 km/s", status: "active" },
  { name: "Starlink", count: "5,400+", coverage: "Global", status: "operational" },
  { name: "GSAT-24", altitude: "35,786 km", type: "Geostationary", status: "active" },
  { name: "Cartosat-3", altitude: "509 km", type: "Earth Observation", status: "active" },
]

const techNews = [
  { title: "Quantum computing breakthrough by Indian researchers", impact: "high", time: "20m" },
  { title: "5G rollout completes in all metro cities", impact: "medium", time: "1h" },
  { title: "Indigenous chip manufacturing facility inaugurated", impact: "high", time: "3h" },
  { title: "Cybersecurity standards updated for critical infra", impact: "medium", time: "4h" },
]

// Monitor data
const worldClocks = [
  { city: "New Delhi", timezone: "IST", offset: "+5:30" },
  { city: "Washington DC", timezone: "EST", offset: "-5:00" },
  { city: "London", timezone: "GMT", offset: "+0:00" },
  { city: "Beijing", timezone: "CST", offset: "+8:00" },
  { city: "Moscow", timezone: "MSK", offset: "+3:00" },
  { city: "Tokyo", timezone: "JST", offset: "+9:00" },
]

const travelAdvisory = [
  { country: "Pakistan", level: "Do Not Travel", color: "bg-red-500" },
  { country: "Afghanistan", level: "Do Not Travel", color: "bg-red-500" },
  { country: "Myanmar", level: "Reconsider Travel", color: "bg-orange-500" },
  { country: "Bangladesh", level: "Exercise Caution", color: "bg-yellow-500" },
  { country: "Sri Lanka", level: "Normal", color: "bg-emerald-500" },
  { country: "Nepal", level: "Normal", color: "bg-emerald-500" },
  { country: "Thailand", level: "Normal", color: "bg-emerald-500" },
  { country: "UAE", level: "Normal", color: "bg-emerald-500" },
]

const airlineIntel = [
  { route: "DEL-LHR", status: "On Time", security: "Normal", delay: "0m" },
  { route: "BOM-DXB", status: "Delayed", security: "Normal", delay: "45m" },
  { route: "DEL-NYC", status: "On Time", security: "Enhanced", delay: "0m" },
  { route: "BLR-SIN", status: "On Time", security: "Normal", delay: "0m" },
  { route: "MAA-KUL", status: "Cancelled", security: "N/A", delay: "N/A" },
]

export function MonitorSection() {
  const [activeTab, setActiveTab] = useState<TabType>("general")
  const { market, isLoading: marketLoading } = useMarket()
  const { weather, isLoading } = useWeather()
  const [selectedChannel, setSelectedChannel] = useState(newsChannels[0])
  const [selectedCam, setSelectedCam] = useState<LiveCam | null>(null)
  const [expandedIntel, setExpandedIntel] = useState<string | null>(null)
  const [selectedStates, setSelectedStates] = useState(["Chhattisgarh", "Delhi", "Karnataka", "Maharashtra"])
  const [newsSearchQuery, setNewsSearchQuery] = useState("")

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-red-400 bg-red-500/20"
      case "high": return "text-orange-400 bg-orange-500/20"
      case "medium": return "text-yellow-400 bg-yellow-500/20"
      case "low": return "text-emerald-400 bg-emerald-500/20"
      default: return "text-muted-foreground bg-muted"
    }
  }

  const getTimeForTimezone = (offset: string) => {
    const now = new Date()
    const [hours, minutes] = offset.split(':').map(Number)
    const offsetMs = (hours * 60 + (hours < 0 ? -minutes : minutes)) * 60 * 1000
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000)
    const targetTime = new Date(utc + offsetMs)
    return targetTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  }

  const handleStateChange = (index: number, newState: string) => {
    const updated = [...selectedStates]
    updated[index] = newState
    setSelectedStates(updated)
  }

  return (
    <div className="h-full flex flex-col bg-card/50 border-t border-border">
      {/* Tab Navigation */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground glow-cyan"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            LIVE
          </span>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {/* General Tab */}
        {activeTab === "general" && (
          <div className="h-full flex">
            {/* Left - Live News */}
            <div className="w-[45%] border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Play className="w-4 h-4 text-red-500" />
                    Live News India
                  </h3>
                  <select
                    value={selectedChannel.id}
                    onChange={(e) => setSelectedChannel(newsChannels.find(c => c.id === e.target.value) || newsChannels[0])}
                    className="bg-secondary text-foreground text-xs px-2 py-1 rounded border border-border"
                  >
                    {newsChannels.map((channel) => (
                      <option key={channel.id} value={channel.id}>
                        {channel.name} ({channel.language})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex-1 p-3">
                <div className="aspect-video bg-black rounded-lg overflow-hidden border border-border">
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedChannel.youtubeId}?autoplay=1&mute=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Channel Quick Switch */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {newsChannels.slice(0, 6).map((channel) => (
                    <button
                      key={channel.id}
                      onClick={() => setSelectedChannel(channel)}
                      className={cn(
                        "px-2 py-1 text-[10px] rounded border transition-colors",
                        selectedChannel.id === channel.id
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/50 text-muted-foreground border-border hover:border-primary/50"
                      )}
                    >
                      {channel.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle - City Cams & Weather */}
            <div className="w-[30%] border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Eye className="w-4 h-4 text-primary" />
                  Live City Cams
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                <div className="grid grid-cols-2 gap-2">
                  {liveCams.map((cam) => (
                    <div
                      key={cam.id}
                      onClick={() => setSelectedCam(selectedCam?.id === cam.id ? null : cam)}
                      className={cn(
                        "relative aspect-video bg-secondary rounded-lg overflow-hidden cursor-pointer border transition-all",
                        selectedCam?.id === cam.id ? "border-primary col-span-2" : "border-border hover:border-primary/50"
                      )}
                    >
                      {selectedCam?.id === cam.id ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${cam.youtubeId}?autoplay=1&mute=1`}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <>
                          <img
                            src={`https://img.youtube.com/vi/${cam.youtubeId}/mqdefault.jpg`}
                            alt={cam.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-1.5">
                            <p className="text-[10px] font-medium text-white truncate">{cam.location}</p>
                            <div className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                              <span className="text-[9px] text-gray-300">Live</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* Weather Section */}
                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Thermometer className="w-3 h-3 text-primary" />
                    Weather & AQI
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {isLoading ? (
                      <p className="text-xs text-muted-foreground">Loading weather...</p>
                    ) : (
                      weather.map((city: any, idx: number) => (
                        <div key={idx} className="p-2 bg-secondary/50 rounded-lg border border-border">
                          <p className="text-[10px] text-muted-foreground">{city.city}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-sm font-semibold text-foreground">{city.temp}°C</span>
                            <Cloud className="w-3 h-3 text-muted-foreground" />
                          </div>
                          <div className="flex items-center justify-between mt-1 text-[9px]">
                            <span className="text-muted-foreground">Humidity: {city.humidity}%</span>
                            <span className="text-emerald-400">{city.weather}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right - AI Insights */}
            <div className="flex-1 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  AI Intelligence Insights
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                <div className="space-y-3">
                  {aiInsights.map((insight, idx) => (
                    <div key={idx} className="p-3 bg-secondary/50 rounded-lg border border-border">
                      <div className="flex items-start gap-2">
                        <div className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
                          insight.type === "alert" ? "bg-red-500/20" :
                            insight.type === "prediction" ? "bg-blue-500/20" :
                              insight.type === "trend" ? "bg-purple-500/20" : "bg-emerald-500/20"
                        )}>
                          {insight.type === "alert" ? <AlertTriangle className="w-3 h-3 text-red-400" /> :
                            insight.type === "prediction" ? <Brain className="w-3 h-3 text-blue-400" /> :
                              insight.type === "trend" ? <TrendingUp className="w-3 h-3 text-purple-400" /> :
                                <BarChart3 className="w-3 h-3 text-emerald-400" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-foreground">{insight.message}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: `${insight.confidence}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-muted-foreground">{insight.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="p-2 bg-secondary/50 rounded-lg border border-border text-center">
                    <p className="text-[10px] text-muted-foreground">Active Alerts</p>
                    <p className="text-lg font-semibold text-red-400">12</p>
                  </div>
                  <div className="p-2 bg-secondary/50 rounded-lg border border-border text-center">
                    <p className="text-[10px] text-muted-foreground">Data Sources</p>
                    <p className="text-lg font-semibold text-primary">847</p>
                  </div>
                  <div className="p-2 bg-secondary/50 rounded-lg border border-border text-center">
                    <p className="text-[10px] text-muted-foreground">Processing</p>
                    <p className="text-lg font-semibold text-emerald-400">98.7%</p>
                  </div>
                  <div className="p-2 bg-secondary/50 rounded-lg border border-border text-center">
                    <p className="text-[10px] text-muted-foreground">Last Update</p>
                    <p className="text-lg font-semibold text-foreground">2s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Intel Tab */}
        {activeTab === "intel" && (
          <div className="h-full flex">
            {/* Headlines */}
            <div className="w-64 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Newspaper className="w-4 h-4 text-primary" />
                  Top Headlines
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {topHeadlines.map((item) => (
                  <div key={item.id} className="p-2 mb-2 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-medium uppercase", getPriorityColor(item.priority))}>
                        {item.priority}
                      </span>
                      <span className="text-[9px] text-muted-foreground">{item.time}</span>
                    </div>
                    <p className="text-xs text-foreground leading-tight">{item.title}</p>
                    <p className="text-[9px] text-muted-foreground mt-1">{item.source}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Intelligence Categories */}
            <div className="flex-1 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Live Intelligence
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <div className="space-y-2">
                  {intelCategories.map((cat) => (
                    <div key={cat.id} className="bg-secondary/30 rounded-lg border border-border overflow-hidden">
                      <button
                        onClick={() => setExpandedIntel(expandedIntel === cat.id ? null : cat.id)}
                        className="w-full p-3 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <cat.icon className={cn("w-4 h-4", cat.color)} />
                          <span className="text-sm font-medium text-foreground">{cat.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary">
                            {cat.headlines.length}
                          </span>
                        </div>
                        <ChevronDown className={cn(
                          "w-4 h-4 text-muted-foreground transition-transform",
                          expandedIntel === cat.id && "rotate-180"
                        )} />
                      </button>

                      {expandedIntel === cat.id && (
                        <div className="border-t border-border p-2 space-y-2">
                          {cat.headlines.map((headline, idx) => (
                            <a
                              key={idx}
                              href={headline.url}
                              className="flex items-start gap-2 p-2 rounded hover:bg-secondary/50 transition-colors group"
                            >
                              <div className="flex-1">
                                <p className="text-xs text-foreground group-hover:text-primary transition-colors">
                                  {headline.title}
                                </p>
                                <p className="text-[9px] text-muted-foreground mt-0.5">{headline.source}</p>
                              </div>
                              <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Media Feeds */}
            <div className="w-80 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  Social Intelligence
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-4">
                {/* Telegram */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Send className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-medium text-foreground">Telegram</span>
                  </div>
                  <div className="space-y-2">
                    {socialFeeds.telegram.map((item, idx) => (
                      <div key={idx} className="p-2 bg-secondary/30 rounded-lg border border-border">
                        <p className="text-[10px] text-blue-400 font-medium">{item.channel}</p>
                        <p className="text-xs text-foreground mt-1">{item.message}</p>
                        <p className="text-[9px] text-muted-foreground mt-1">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Twitter */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Hash className="w-4 h-4 text-sky-400" />
                    <span className="text-xs font-medium text-foreground">Twitter/X Trending</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {socialFeeds.twitter.map((item, idx) => (
                      <div key={idx} className={cn(
                        "px-2 py-1 rounded-full border text-xs",
                        item.trending
                          ? "bg-sky-500/20 border-sky-500/50 text-sky-400"
                          : "bg-secondary/30 border-border text-muted-foreground"
                      )}>
                        {item.hashtag} <span className="text-[9px]">({item.tweets})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Facebook */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Facebook className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-foreground">Facebook</span>
                  </div>
                  <div className="space-y-2">
                    {socialFeeds.facebook.map((item, idx) => (
                      <div key={idx} className="p-2 bg-secondary/30 rounded-lg border border-border">
                        <p className="text-[10px] text-blue-500 font-medium">{item.page}</p>
                        <p className="text-xs text-foreground mt-1">{item.post}</p>
                        <div className="flex items-center gap-2 mt-1 text-[9px] text-muted-foreground">
                          <span>{item.likes} likes</span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regional Tab */}
        {activeTab === "regional" && (
          <div className="h-full p-4 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectedStates.map((state, stateIdx) => (
                <div key={stateIdx} className="bg-secondary/30 rounded-lg border border-border overflow-hidden">
                  <div className="p-3 border-b border-border flex items-center justify-between">
                    <h4 className="font-medium text-foreground text-sm">{state}</h4>
                    <select
                      value={state}
                      onChange={(e) => handleStateChange(stateIdx, e.target.value)}
                      className="bg-secondary text-foreground text-[10px] px-2 py-1 rounded border border-border"
                    >
                      {indianStates.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="p-2 space-y-2 max-h-64 overflow-y-auto">
                    {(stateNews[state] || stateNews["Delhi"]).map((news, idx) => (
                      <div key={idx} className="p-2 bg-secondary/50 rounded border border-border hover:border-primary/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn(
                            "px-1.5 py-0.5 rounded text-[8px] font-medium uppercase",
                            news.category === "security" ? "bg-red-500/20 text-red-400" :
                              news.category === "economy" ? "bg-emerald-500/20 text-emerald-400" :
                                news.category === "tech" ? "bg-cyan-500/20 text-cyan-400" :
                                  news.category === "defense" ? "bg-orange-500/20 text-orange-400" :
                                    news.category === "environment" ? "bg-blue-500/20 text-blue-400" :
                                      "bg-gray-500/20 text-gray-400"
                          )}>
                            {news.category}
                          </span>
                          <span className="text-[9px] text-muted-foreground">{news.time}</span>
                        </div>
                        <p className="text-[11px] text-foreground leading-tight">{news.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Market Tab */}
        {activeTab === "market" && (
          <div className="h-full flex">
            {/* Market Indices */}
            <div className="w-72 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground">Market Indices</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {marketLoading ? (
                  <p className="text-xs text-muted-foreground">Loading market...</p>
                ) : (
                  <>
                    <div>Sensex: {market.sensex?.toFixed(0)}</div>
                    <div>Nifty: {market.nifty?.toFixed(0)}</div>
                    <div>Brent Oil: ${market.brent}</div>
                  </>
                )}
              </div>
            </div>

            {/* Commodities */}
            <div className="w-64 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground">Commodities</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <div className="grid grid-cols-2 gap-2">
                  {commodities.map((item, idx) => (
                    <div key={idx} className="p-2 bg-secondary/30 rounded-lg border border-border">
                      <p className="text-[10px] text-muted-foreground">{item.name}</p>
                      <p className="text-sm font-mono font-semibold text-foreground">{item.value}</p>
                      <p className={cn("text-[10px]", item.trend === "up" ? "text-emerald-400" : "text-red-400")}>
                        {item.change}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sector Heatmap */}
            <div className="flex-1 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground">Sector Heatmap</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <div className="grid grid-cols-5 gap-2">
                  {sectorHeatmap.map((sector, idx) => (
                    <div key={idx} className={cn(
                      "aspect-square rounded-lg flex flex-col items-center justify-center border border-border/50",
                      sector.color
                    )}>
                      <p className="text-[10px] font-medium text-white">{sector.sector}</p>
                      <p className="text-xs font-semibold text-white">{sector.change}</p>
                    </div>
                  ))}
                </div>

                {/* Market Radar */}
                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-foreground mb-2">Market Radar</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {marketRadar.map((item, idx) => (
                      <div key={idx} className="p-2 bg-secondary/30 rounded-lg border border-border">
                        <p className="text-[10px] text-muted-foreground">{item.indicator}</p>
                        <p className="text-sm font-mono font-semibold text-foreground">{item.value}</p>
                        <span className={cn(
                          "text-[9px] px-1.5 py-0.5 rounded",
                          item.sentiment === "bullish" ? "bg-emerald-500/20 text-emerald-400" :
                            item.sentiment === "bearish" ? "bg-red-500/20 text-red-400" :
                              "bg-gray-500/20 text-gray-400"
                        )}>
                          {item.sentiment}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Economic Warfare */}
            <div className="w-72 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-400" />
                  Economic Warfare
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {economicWarfare.map((item, idx) => (
                  <div key={idx} className="p-2 bg-orange-500/10 rounded-lg border border-orange-500/30 cursor-pointer hover:border-orange-500/50 transition-colors">
                    <p className="text-xs text-foreground">{item.title}</p>
                    <p className="text-[9px] text-muted-foreground mt-1">{item.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Crypto Tab */}
        {activeTab === "crypto" && (
          <div className="h-full flex">
            {/* BTC ETF Tracker */}
            <div className="w-80 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Bitcoin className="w-4 h-4 text-orange-400" />
                  BTC ETF Tracker
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {marketLoading ? (
                  <p className="text-xs text-muted-foreground">Loading crypto...</p>
                ) : (
                  <div className="space-y-2">
                    <div className="p-3 bg-secondary/30 rounded-lg border border-border">
                      <p className="text-sm font-medium text-foreground">Bitcoin</p>
                      <p className="text-lg font-mono text-emerald-400">₹{market.bitcoin}</p>
                    </div>

                    <div className="p-3 bg-secondary/30 rounded-lg border border-border">
                      <p className="text-sm font-medium text-foreground">Ethereum</p>
                      <p className="text-lg font-mono text-blue-400">₹{market.ethereum}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stablecoins */}
            <div className="w-64 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  Stablecoins
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {stablecoins.map((coin, idx) => (
                  <div key={idx} className="p-3 bg-secondary/30 rounded-lg border border-border">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{coin.name}</p>
                      <span className={cn(
                        "text-xs font-mono",
                        Math.abs(parseFloat(coin.peg) - 1) < 0.001 ? "text-emerald-400" : "text-orange-400"
                      )}>
                        ${coin.peg}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2 text-[10px] text-muted-foreground">
                      <span>MCap: {coin.marketCap}</span>
                      <span>Vol: {coin.volume}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Layoffs Tracker */}
            <div className="w-72 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-red-400" />
                  Layoffs Tracker
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {layoffsTracker.map((item, idx) => (
                  <div key={idx} className="p-3 bg-red-500/10 rounded-lg border border-red-500/30">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{item.company}</p>
                      <span className="text-sm font-semibold text-red-400">{item.count}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1 text-[10px] text-muted-foreground">
                      <span>{item.sector}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI/ML News */}
            <div className="flex-1 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Bot className="w-4 h-4 text-purple-400" />
                  AI / ML News
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {aiMlNews.map((item, idx) => (
                  <div key={idx} className="p-3 bg-secondary/30 rounded-lg border border-border hover:border-purple-500/50 transition-colors cursor-pointer">
                    <p className="text-xs text-foreground">{item.title}</p>
                    <div className="flex items-center justify-between mt-2 text-[9px] text-muted-foreground">
                      <span>{item.source}</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tech Tab */}
        {activeTab === "tech" && (
          <div className="h-full flex">
            {/* Tech Readiness Index */}
            <div className="w-80 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-primary" />
                  Tech Readiness Index
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <div className="space-y-2">
                  {techReadinessIndex.map((country, idx) => (
                    <div key={idx} className={cn(
                      "p-3 rounded-lg border",
                      country.country === "India"
                        ? "bg-primary/10 border-primary/50"
                        : "bg-secondary/30 border-border"
                    )}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-muted-foreground w-6">#{country.rank}</span>
                          <span className="text-sm font-medium text-foreground">{country.country}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">{country.score}</span>
                          {country.change !== 0 && (
                            <span className={cn(
                              "text-[10px]",
                              country.change > 0 ? "text-emerald-400" : "text-red-400"
                            )}>
                              {country.change > 0 ? `+${country.change}` : country.change}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", country.country === "India" ? "bg-primary" : "bg-muted-foreground")}
                          style={{ width: `${country.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Satellite Trackers */}
            <div className="w-72 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Satellite className="w-4 h-4 text-cyan-400" />
                  Satellite Trackers
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {satelliteTrackers.map((sat, idx) => (
                  <div key={idx} className="p-3 bg-secondary/30 rounded-lg border border-border">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{sat.name}</p>
                      <span className={cn(
                        "text-[9px] px-1.5 py-0.5 rounded",
                        sat.status === "active" || sat.status === "operational"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-gray-500/20 text-gray-400"
                      )}>
                        {sat.status}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-muted-foreground">{sat.altitude ? "Altitude" : "Count"}</span>
                        <p className="text-foreground font-mono">{sat.altitude || sat.count}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">{sat.velocity ? "Velocity" : sat.coverage ? "Coverage" : "Type"}</span>
                        <p className="text-foreground font-mono">{sat.velocity || sat.coverage || sat.type}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech News */}
            <div className="flex-1 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-primary" />
                  Tech Intelligence
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {techNews.map((item, idx) => (
                  <div key={idx} className="p-3 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="flex items-start gap-2">
                      <span className={cn(
                        "mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-medium uppercase",
                        item.impact === "high" ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"
                      )}>
                        {item.impact}
                      </span>
                      <div className="flex-1">
                        <p className="text-xs text-foreground">{item.title}</p>
                        <p className="text-[9px] text-muted-foreground mt-1">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Monitor Tab */}
        {activeTab === "monitor" && (
          <div className="h-full flex">
            {/* World Clock */}
            <div className="w-64 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  World Clock
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {worldClocks.map((clock, idx) => (
                  <div key={idx} className={cn(
                    "p-3 rounded-lg border",
                    clock.city === "New Delhi"
                      ? "bg-primary/10 border-primary/50"
                      : "bg-secondary/30 border-border"
                  )}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{clock.city}</p>
                        <p className="text-[10px] text-muted-foreground">{clock.timezone} ({clock.offset})</p>
                      </div>
                      <p className="text-lg font-mono font-semibold text-foreground">
                        {getTimeForTimezone(clock.offset)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Advisory */}
            <div className="w-72 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-orange-400" />
                  Security Advisory
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {travelAdvisory.map((country, idx) => (
                  <div key={idx} className="p-2 bg-secondary/30 rounded-lg border border-border flex items-center gap-3">
                    <div className={cn("w-3 h-3 rounded-full", country.color)} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{country.country}</p>
                      <p className="text-[10px] text-muted-foreground">{country.level}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Airline Intelligence */}
            <div className="w-80 border-r border-border flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Plane className="w-4 h-4 text-cyan-400" />
                  Airline Intelligence
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-muted-foreground border-b border-border">
                      <th className="text-left py-2">Route</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Security</th>
                      <th className="text-left py-2">Delay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {airlineIntel.map((flight, idx) => (
                      <tr key={idx} className="border-b border-border/50">
                        <td className="py-2 font-mono">{flight.route}</td>
                        <td className={cn("py-2",
                          flight.status === "On Time" ? "text-emerald-400" :
                            flight.status === "Delayed" ? "text-orange-400" :
                              "text-red-400"
                        )}>
                          {flight.status}
                        </td>
                        <td className={cn("py-2",
                          flight.security === "Enhanced" ? "text-orange-400" : "text-muted-foreground"
                        )}>
                          {flight.security}
                        </td>
                        <td className="py-2 text-muted-foreground">{flight.delay}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* News Search */}
            <div className="flex-1 flex flex-col">
              <div className="p-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Search className="w-4 h-4 text-primary" />
                  Event Search
                </h3>
              </div>
              <div className="p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={newsSearchQuery}
                    onChange={(e) => setNewsSearchQuery(e.target.value)}
                    placeholder="Search events, incidents, news..."
                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                <div className="text-center text-muted-foreground py-8">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Enter keywords to search</p>
                  <p className="text-xs mt-1">Search across all intelligence sources</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
