"use client"

import { useState, useEffect } from "react"
import { 
  MapPin, 
  Clock, 
  Thermometer, 
  Cloud, 
  Wind, 
  Droplets, 
  Sun,
  CloudRain,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Fuel,
  Newspaper,
  Shield,
  Eye,
  Calendar,
  Sunrise,
  Sunset,
  Gauge,
  Zap,
  Activity
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { ViewMode, SelectedState } from "@/lib/types"

interface LocationDetailsPanelProps {
  viewMode: ViewMode
  selectedLocation?: {
    name: string
    coordinates: { lat: number; lng: number }
  } | null
  selectedState?: SelectedState | null
}

interface WeatherData {
  temperature: number
  feelsLike: number
  condition: string
  humidity: number
  windSpeed: number
  windDirection: string
  visibility: number
  uvIndex: number
  pressure: number
  sunrise: string
  sunset: string
  aqi: number
  aqiStatus: string
}

interface FuelPrice {
  type: string
  price: number
  change: number
  trend: "up" | "down" | "stable"
}

interface LocalNews {
  id: string
  title: string
  category: string
  time: string
  risk: "low" | "medium" | "high"
}

interface Prediction {
  type: string
  probability: number
  severity: "low" | "medium" | "high"
  description: string
}

interface Risk {
  type: string
  level: "low" | "medium" | "high" | "critical"
  description: string
}

// Mock data generators
function getLocationData(viewMode: ViewMode) {
  const locations = {
    india: { name: "New Delhi, India", coordinates: { lat: 28.6139, lng: 77.2090 }, timezone: "IST" },
    "south-asia": { name: "Mumbai, India", coordinates: { lat: 19.0760, lng: 72.8777 }, timezone: "IST" },
    world: { name: "Singapore", coordinates: { lat: 1.3521, lng: 103.8198 }, timezone: "SGT" }
  }
  return locations[viewMode] || locations.india
}

function getWeatherData(): WeatherData {
  return {
    temperature: 32,
    feelsLike: 36,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    windDirection: "NW",
    visibility: 8,
    uvIndex: 7,
    pressure: 1013,
    sunrise: "06:12",
    sunset: "18:45",
    aqi: 142,
    aqiStatus: "Moderate"
  }
}

function getFuelPrices(): FuelPrice[] {
  return [
    { type: "Petrol", price: 94.72, change: 0.35, trend: "up" },
    { type: "Diesel", price: 87.62, change: -0.12, trend: "down" },
    { type: "CNG", price: 74.09, change: 0.00, trend: "stable" },
    { type: "LPG (14.2kg)", price: 903.00, change: 50.00, trend: "up" }
  ]
}

function getLocalNews(): LocalNews[] {
  return [
    { id: "1", title: "Metro expansion phase 4 approved for eastern corridor", category: "Infrastructure", time: "2h ago", risk: "low" },
    { id: "2", title: "Air quality alert issued for next 48 hours", category: "Environment", time: "4h ago", risk: "medium" },
    { id: "3", title: "Traffic diversion on Ring Road due to VIP movement", category: "Traffic", time: "1h ago", risk: "low" },
    { id: "4", title: "Cyber attack attempted on power grid - neutralized", category: "Security", time: "6h ago", risk: "high" },
    { id: "5", title: "Water supply disruption in South Delhi areas", category: "Utilities", time: "3h ago", risk: "medium" }
  ]
}

function getPredictions(): Prediction[] {
  return [
    { type: "Weather", probability: 75, severity: "medium", description: "Thunderstorm expected in evening" },
    { type: "Traffic", probability: 85, severity: "low", description: "Peak congestion 5-8 PM on NH-48" },
    { type: "Air Quality", probability: 90, severity: "high", description: "AQI to worsen to 180+ by tomorrow" },
    { type: "Power", probability: 40, severity: "low", description: "Possible load shedding in sector 5-8" }
  ]
}

function getRisks(): Risk[] {
  return [
    { type: "Heat Wave", level: "medium", description: "Max temp 40°C+ expected next 3 days" },
    { type: "Flooding", level: "low", description: "Minor waterlogging possible in low areas" },
    { type: "Cyber Threat", level: "high", description: "Elevated threat level for financial sector" },
    { type: "Air Pollution", level: "critical", description: "PM2.5 levels exceeding safe limits" }
  ]
}

export function LocationDetailsPanel({ viewMode, selectedLocation, selectedState }: LocationDetailsPanelProps) {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  
  // Determine the location to display based on priority: selectedState > selectedLocation > viewMode default
  const location = selectedState 
    ? { name: `${selectedState.name}, India`, coordinates: selectedState.coordinates, timezone: "IST" }
    : selectedLocation 
      ? { name: selectedLocation.name, coordinates: selectedLocation.coordinates, timezone: "IST" }
      : getLocationData(viewMode)
  const weather = getWeatherData()
  const fuelPrices = getFuelPrices()
  const localNews = getLocalNews()
  const predictions = getPredictions()
  const risks = getRisks()

  useEffect(() => {
    setIsMounted(true)
    setCurrentTime(new Date())
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const getWeatherIcon = (condition: string) => {
    if (condition.includes("Rain")) return <CloudRain className="h-5 w-5" />
    if (condition.includes("Cloud")) return <Cloud className="h-5 w-5" />
    return <Sun className="h-5 w-5" />
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical": return "text-red-500 bg-red-500/20 border-red-500/30"
      case "high": return "text-orange-400 bg-orange-500/20 border-orange-500/30"
      case "medium": return "text-amber-400 bg-amber-500/20 border-amber-500/30"
      default: return "text-emerald-400 bg-emerald-500/20 border-emerald-500/30"
    }
  }

  const getAqiColor = (aqi: number) => {
    if (aqi > 200) return "text-red-500"
    if (aqi > 150) return "text-orange-400"
    if (aqi > 100) return "text-amber-400"
    return "text-emerald-400"
  }

  return (
    <div className="h-full flex flex-col bg-card border-l border-border overflow-hidden">
      {/* Panel Header - Location */}
      <div className="p-3 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground tracking-wide">{location.name}</h2>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
          <span>{location.coordinates.lat.toFixed(4)}°N, {location.coordinates.lng.toFixed(4)}°E</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* State Information (when a state is selected) */}
        {selectedState && (
          <div className="p-3 bg-gradient-to-br from-violet-500/10 to-blue-500/5 rounded-lg border border-violet-500/20">
            <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1 mb-2">
              <MapPin className="h-3.5 w-3.5 text-violet-400" />
              STATE DETAILS
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 bg-secondary/30 rounded">
                <span className="text-[10px] text-muted-foreground">Capital</span>
                <p className="text-xs font-medium text-foreground">{selectedState.capital}</p>
              </div>
              <div className="p-2 bg-secondary/30 rounded">
                <span className="text-[10px] text-muted-foreground">Population</span>
                <p className="text-xs font-medium text-foreground">{selectedState.population}</p>
              </div>
              <div className="p-2 bg-secondary/30 rounded">
                <span className="text-[10px] text-muted-foreground">Area</span>
                <p className="text-xs font-medium text-foreground">{selectedState.area}</p>
              </div>
              <div className="p-2 bg-secondary/30 rounded">
                <span className="text-[10px] text-muted-foreground">Code</span>
                <p className="text-xs font-medium text-foreground">{selectedState.code}</p>
              </div>
            </div>
          </div>
        )}

        {/* Time & Date */}
        <div className="p-3 bg-secondary/30 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-2xl font-mono font-bold text-foreground" suppressHydrationWarning>
                  {isMounted && currentTime ? currentTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--:--:--"}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span suppressHydrationWarning>{isMounted && currentTime ? currentTime.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "Loading..."}</span>
              </div>
            </div>
            <div className="text-right text-[10px] text-muted-foreground">
              <div className="flex items-center gap-1 justify-end">
                <Sunrise className="h-3 w-3 text-amber-400" />
                <span>{weather.sunrise}</span>
              </div>
              <div className="flex items-center gap-1 justify-end mt-1">
                <Sunset className="h-3 w-3 text-orange-400" />
                <span>{weather.sunset}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Weather Section */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <Thermometer className="h-3.5 w-3.5 text-primary" />
            WEATHER CONDITIONS
          </h3>
          
          <div className="p-3 bg-gradient-to-br from-sky-500/10 to-blue-500/5 rounded-lg border border-sky-500/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-sky-500/20 rounded-lg text-sky-400">
                  {getWeatherIcon(weather.condition)}
                </div>
                <div>
                  <span className="text-3xl font-bold text-foreground">{weather.temperature}°C</span>
                  <p className="text-xs text-muted-foreground">Feels like {weather.feelsLike}°C</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-foreground">{weather.condition}</span>
                <div className={cn("text-xs font-medium", getAqiColor(weather.aqi))}>
                  AQI: {weather.aqi} ({weather.aqiStatus})
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center p-2 bg-secondary/30 rounded">
                <Droplets className="h-3 w-3 text-blue-400 mx-auto mb-1" />
                <span className="text-xs font-medium text-foreground">{weather.humidity}%</span>
                <p className="text-[9px] text-muted-foreground">Humidity</p>
              </div>
              <div className="text-center p-2 bg-secondary/30 rounded">
                <Wind className="h-3 w-3 text-cyan-400 mx-auto mb-1" />
                <span className="text-xs font-medium text-foreground">{weather.windSpeed}</span>
                <p className="text-[9px] text-muted-foreground">km/h {weather.windDirection}</p>
              </div>
              <div className="text-center p-2 bg-secondary/30 rounded">
                <Sun className="h-3 w-3 text-amber-400 mx-auto mb-1" />
                <span className="text-xs font-medium text-foreground">{weather.uvIndex}</span>
                <p className="text-[9px] text-muted-foreground">UV Index</p>
              </div>
              <div className="text-center p-2 bg-secondary/30 rounded">
                <Gauge className="h-3 w-3 text-purple-400 mx-auto mb-1" />
                <span className="text-xs font-medium text-foreground">{weather.pressure}</span>
                <p className="text-[9px] text-muted-foreground">hPa</p>
              </div>
            </div>
          </div>
        </div>

        {/* Fuel Prices */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <Fuel className="h-3.5 w-3.5 text-amber-400" />
            FUEL PRICES (INR)
          </h3>
          
          <div className="grid grid-cols-2 gap-2">
            {fuelPrices.map((fuel) => (
              <div key={fuel.type} className="p-2 bg-secondary/30 rounded border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">{fuel.type}</span>
                  {fuel.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-red-400" />
                  ) : fuel.trend === "down" ? (
                    <TrendingDown className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Activity className="h-3 w-3 text-muted-foreground" />
                  )}
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-mono font-bold text-foreground">₹{fuel.price.toFixed(2)}</span>
                  <span className={cn(
                    "text-[10px]",
                    fuel.trend === "up" ? "text-red-400" : fuel.trend === "down" ? "text-emerald-400" : "text-muted-foreground"
                  )}>
                    {fuel.trend === "up" ? "+" : fuel.trend === "down" ? "" : ""}
                    {fuel.change !== 0 ? fuel.change.toFixed(2) : "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictions */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            PREDICTIONS (24H)
          </h3>
          
          <div className="space-y-2">
            {predictions.map((pred, index) => (
              <div key={index} className="p-2 bg-secondary/30 rounded border border-border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-foreground">{pred.type}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded",
                      getRiskColor(pred.severity)
                    )}>
                      {pred.probability}%
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground">{pred.description}</p>
                <div className="mt-1.5 h-1 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full",
                      pred.severity === "high" ? "bg-orange-500" :
                      pred.severity === "medium" ? "bg-amber-500" : "bg-emerald-500"
                    )}
                    style={{ width: `${pred.probability}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Alerts */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
            ACTIVE RISKS
          </h3>
          
          <div className="space-y-2">
            {risks.map((risk, index) => (
              <div key={index} className={cn(
                "p-2 rounded border",
                getRiskColor(risk.level)
              )}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-medium">{risk.type}</span>
                  <span className="text-[10px] font-bold uppercase">{risk.level}</span>
                </div>
                <p className="text-[10px] opacity-80">{risk.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Local News */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <Newspaper className="h-3.5 w-3.5 text-blue-400" />
            LOCAL UPDATES
          </h3>
          
          <div className="space-y-2">
            {localNews.map((news) => (
              <div key={news.id} className="p-2 bg-secondary/30 rounded border border-border hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-foreground leading-relaxed line-clamp-2">{news.title}</p>
                  <span className={cn(
                    "shrink-0 w-2 h-2 rounded-full mt-1",
                    news.risk === "high" ? "bg-red-500" :
                    news.risk === "medium" ? "bg-amber-500" : "bg-emerald-500"
                  )} />
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[10px] text-muted-foreground">
                  <span className="px-1.5 py-0.5 bg-secondary rounded">{news.category}</span>
                  <span>{news.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel Footer */}
      <div className="p-2 border-t border-border bg-secondary/20">
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            Data Sources: 8 Active
          </span>
          <span className="flex items-center gap-1">
            <Shield className="h-3 w-3 text-primary" />
            Verified Intel
          </span>
        </div>
      </div>
    </div>
  )
}
