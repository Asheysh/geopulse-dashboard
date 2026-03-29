export interface NewsItem {
  id: string
  title: string
  description: string
  source: string
  category: "politics" | "economy" | "security" | "environment"
  risk: "low" | "medium" | "high"
  region: "india" | "asia"
  location: string
  coordinates: {
    lat: number
    lng: number
  }
  timestamp: string
  timeAgo: string
}

export interface MapEvent {
  id: string
  title: string
  description: string
  location: string
  coordinates: {
    lat: number
    lng: number
  }
  risk: "low" | "medium" | "high"
  category: "politics" | "economy" | "security" | "environment"
  timestamp: string
  layerType?: MapLayerType
}

export interface IntelligenceSummary {
  summary: string
  alertLevel: "stable" | "watch" | "high-alert"
  stabilityIndex: number
  lastUpdated: string
  keyMetrics: {
    activeAlerts: number
    watchItems: number
    stableAreas: number
  }
}

export interface EconomicIndicator {
  value: number
  change: number
  trend: "up" | "down"
}

export interface EnvironmentalAlert {
  type: string
  location: string
  severity: string
  aqi?: number
  windSpeed?: string
}

export interface SummaryData {
  india: IntelligenceSummary
  asia: IntelligenceSummary
  economicIndicators: {
    sensex: EconomicIndicator
    nifty: EconomicIndicator
    usdInr: EconomicIndicator
    crudeBrent: EconomicIndicator
  }
  environmentalAlerts: EnvironmentalAlert[]
}

export type ViewMode = "india" | "south-asia" | "world"

export type TimeRange = "24h" | "7d" | "30d"

// Security layer types
export type SecurityLayerType = "conflict-zones" | "terrorism" | "cyber-threats" | "critical-alerts"

// Military layer types
export type MilitaryLayerType = "military-threats" | "military-bases" | "nuclear-bases" | "ai-detected"

// Environment layer types
export type EnvironmentLayerType = "earthquake" | "fire" | "hurricane" | "flood" | "storm" | "volcano"

// Monitoring layer types
export type MonitoringLayerType = "webcams" | "satellites"

// Combined map layer type
export type MapLayerType = SecurityLayerType | MilitaryLayerType | EnvironmentLayerType | MonitoringLayerType

// Map layer item for rendering
export interface MapLayerItem {
  id: string
  type: MapLayerType
  title: string
  description: string
  location: string
  coordinates: {
    lat: number
    lng: number
  }
  risk?: "low" | "medium" | "high"
  status?: string
  url?: string // For webcams/live feeds
  lastUpdated?: string
}

// Layer configuration
export interface LayerConfig {
  enabled: boolean
  items: MapLayerItem[]
}

export interface ActiveLayers {
  security: SecurityLayerType[]
  military: MilitaryLayerType[]
  environment: EnvironmentLayerType[]
  monitoring: MonitoringLayerType[]
}

export interface SelectedState {
  name: string
  code: string
  capital: string
  population: string
  area: string
  coordinates: { lat: number; lng: number }
}
