"use client"

import { useState } from "react"
import { 
  AlertTriangle, TrendingUp, Shield, Leaf, Vote, Clock, MapPin, ChevronDown,
  Crosshair, Skull, Bug, AlertCircle, Target, Building2, Atom, Bot,
  Mountain, Flame, Wind, Droplets, CloudLightning, CircleDot,
  Camera, Satellite, Eye, Layers
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { 
  NewsItem, TimeRange, SecurityLayerType, MilitaryLayerType, 
  EnvironmentLayerType, MonitoringLayerType, ActiveLayers 
} from "@/lib/types"

const categoryConfig = {
  politics: { icon: Vote, label: "Politics", color: "text-blue-400" },
  economy: { icon: TrendingUp, label: "Economy", color: "text-emerald-400" },
  security: { icon: Shield, label: "Security", color: "text-amber-400" },
  environment: { icon: Leaf, label: "Environment", color: "text-teal-400" }
}

const riskConfig = {
  low: { label: "LOW", bgColor: "bg-emerald-500/20", textColor: "text-emerald-400", borderColor: "border-emerald-500/30" },
  medium: { label: "MED", bgColor: "bg-amber-500/20", textColor: "text-amber-400", borderColor: "border-amber-500/30" },
  high: { label: "HIGH", bgColor: "bg-red-500/20", textColor: "text-red-400", borderColor: "border-red-500/30" }
}

const securityOptions: { value: SecurityLayerType; label: string; icon: typeof Crosshair }[] = [
  { value: "conflict-zones", label: "Conflict Zones", icon: Crosshair },
  { value: "terrorism", label: "Terrorism", icon: Skull },
  { value: "cyber-threats", label: "Cyber Threats", icon: Bug },
  { value: "critical-alerts", label: "Critical Alerts", icon: AlertCircle }
]

const militaryOptions: { value: MilitaryLayerType; label: string; icon: typeof Target }[] = [
  { value: "military-threats", label: "Military Threats", icon: Target },
  { value: "military-bases", label: "Military Bases", icon: Building2 },
  { value: "nuclear-bases", label: "Nuclear Bases", icon: Atom },
  { value: "ai-detected", label: "AI Detected", icon: Bot }
]

const environmentOptions: { value: EnvironmentLayerType; label: string; icon: typeof Mountain }[] = [
  { value: "earthquake", label: "Earthquake", icon: Mountain },
  { value: "fire", label: "Fires", icon: Flame },
  { value: "hurricane", label: "Hurricane", icon: Wind },
  { value: "flood", label: "Flood", icon: Droplets },
  { value: "storm", label: "Storm", icon: CloudLightning },
  { value: "volcano", label: "Volcano", icon: CircleDot }
]

const monitoringOptions: { value: MonitoringLayerType; label: string; icon: typeof Camera }[] = [
  { value: "webcams", label: "Live Webcams", icon: Camera },
  { value: "satellites", label: "Satellites", icon: Satellite }
]

interface NewsPanelProps {
  news: NewsItem[]
  isLoading: boolean
  onSelectNews: (news: NewsItem) => void
  selectedNewsId: string | null
  timeRange: TimeRange
  onTimeRangeChange: (range: TimeRange) => void
  activeLayers: ActiveLayers
  onLayersChange: (layers: ActiveLayers) => void
}

export function NewsPanel({ 
  news, 
  isLoading, 
  onSelectNews, 
  selectedNewsId,
  timeRange,
  onTimeRangeChange,
  activeLayers,
  onLayersChange
}: NewsPanelProps) {
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [riskFilter, setRiskFilter] = useState<string | null>(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isLayersOpen, setIsLayersOpen] = useState(false)
  const [isNewsOpen, setIsNewsOpen] = useState(true)
  const [activeSection, setActiveSection] = useState<"security" | "military" | "environment" | "monitoring" | null>(null)
  
  const filteredNews = news.filter(item => {
    if (categoryFilter && item.category !== categoryFilter) return false
    if (riskFilter && item.risk !== riskFilter) return false
    return true
  })
  
  const highRiskCount = news.filter(n => n.risk === "high").length
  const mediumRiskCount = news.filter(n => n.risk === "medium").length

  const toggleSecurityLayer = (layer: SecurityLayerType) => {
    const current = activeLayers.security
    const updated = current.includes(layer) 
      ? current.filter(l => l !== layer)
      : [...current, layer]
    onLayersChange({ ...activeLayers, security: updated })
  }

  const toggleMilitaryLayer = (layer: MilitaryLayerType) => {
    const current = activeLayers.military
    const updated = current.includes(layer) 
      ? current.filter(l => l !== layer)
      : [...current, layer]
    onLayersChange({ ...activeLayers, military: updated })
  }

  const toggleEnvironmentLayer = (layer: EnvironmentLayerType) => {
    const current = activeLayers.environment
    const updated = current.includes(layer) 
      ? current.filter(l => l !== layer)
      : [...current, layer]
    onLayersChange({ ...activeLayers, environment: updated })
  }

  const toggleMonitoringLayer = (layer: MonitoringLayerType) => {
    const current = activeLayers.monitoring
    const updated = current.includes(layer) 
      ? current.filter(l => l !== layer)
      : [...current, layer]
    onLayersChange({ ...activeLayers, monitoring: updated })
  }

  const totalActiveLayers = 
    activeLayers.security.length + 
    activeLayers.military.length + 
    activeLayers.environment.length + 
    activeLayers.monitoring.length
  
  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Panel Header */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-foreground tracking-wide flex items-center gap-2">
            <Eye className="h-4 w-4 text-primary" />
            INSIGHTS
          </h2>
          <div className="flex items-center gap-2">
            {highRiskCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded">
                {highRiskCount} HIGH
              </span>
            )}
            {mediumRiskCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded">
                {mediumRiskCount} MED
              </span>
            )}
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-1 mb-2">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider mr-2">Time:</span>
          {(["24h", "7d", "30d"] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => onTimeRangeChange(range)}
              className={cn(
                "px-2 py-0.5 text-[10px] rounded border transition-colors",
                timeRange === range
                  ? "bg-primary/20 border-primary text-primary"
                  : "bg-secondary/50 border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {range === "24h" ? "24 Hours" : range === "7d" ? "7 Days" : "30 Days"}
            </button>
          ))}
        </div>
        
        {/* Filter Toggle */}
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="w-full flex items-center justify-between px-2 py-1.5 bg-secondary/50 rounded text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>Filters {(categoryFilter || riskFilter) && `(Active)`}</span>
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", isFilterOpen && "rotate-180")} />
        </button>
        
        {/* Filter Options */}
        {isFilterOpen && (
          <div className="mt-2 p-2 bg-secondary/30 rounded border border-border space-y-2">
            <div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Category</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {Object.entries(categoryConfig).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => setCategoryFilter(categoryFilter === key ? null : key)}
                    className={cn(
                      "px-2 py-0.5 text-[10px] rounded border transition-colors",
                      categoryFilter === key
                        ? "bg-primary/20 border-primary text-primary"
                        : "bg-secondary/50 border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {config.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Risk Level</span>
              <div className="flex gap-1 mt-1">
                {Object.entries(riskConfig).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => setRiskFilter(riskFilter === key ? null : key)}
                    className={cn(
                      "px-2 py-0.5 text-[10px] rounded border transition-colors",
                      riskFilter === key
                        ? `${config.bgColor} ${config.borderColor} ${config.textColor}`
                        : "bg-secondary/50 border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {config.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* News List Section - Collapsible */}
      <div className="flex flex-col min-h-0">
        {/* News Header - Collapsible Toggle */}
        <button
          onClick={() => setIsNewsOpen(!isNewsOpen)}
          className="w-full p-3 flex items-center justify-between border-b border-border hover:bg-secondary/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-medium text-foreground">News & Alerts</span>
            <span className="px-1.5 py-0.5 text-[10px] bg-secondary/50 text-muted-foreground border border-border rounded">
              {filteredNews.length}
            </span>
          </div>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isNewsOpen && "rotate-180")} />
        </button>

        {/* News List Content */}
        {isNewsOpen && (
          <div className="flex-1 overflow-y-auto min-h-0">
            {isLoading ? (
              <div className="flex items-center justify-center h-32">
                <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredNews.map((item) => {
                  const CategoryIcon = categoryConfig[item.category].icon
                  const risk = riskConfig[item.risk]
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelectNews(item)}
                      className={cn(
                        "w-full p-3 text-left hover:bg-secondary/30 transition-colors",
                        selectedNewsId === item.id && "bg-primary/10 border-l-2 border-l-primary"
                      )}
                    >
                      {/* Risk Badge & Time */}
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "px-1.5 py-0.5 text-[10px] font-bold rounded border",
                            risk.bgColor, risk.textColor, risk.borderColor
                          )}>
                            {risk.label}
                          </span>
                          <span className={cn(
                            "flex items-center gap-1 text-[10px]",
                            categoryConfig[item.category].color
                          )}>
                            <CategoryIcon className="h-3 w-3" />
                            {categoryConfig[item.category].label}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.timeAgo}
                        </span>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xs font-medium text-foreground leading-snug mb-1.5 line-clamp-2">
                        {item.title}
                      </h3>
                      
                      {/* Location */}
                      {item.location && (
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Map Layers Section - Now at bottom with collapsible dropdown */}
      <div className="border-t border-border">
        <button
          onClick={() => setIsLayersOpen(!isLayersOpen)}
          className="w-full p-3 flex items-center justify-between hover:bg-secondary/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-foreground">Map Layers</span>
            {totalActiveLayers > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-primary/20 text-primary border border-primary/30 rounded">
                {totalActiveLayers} active
              </span>
            )}
          </div>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isLayersOpen && "rotate-180")} />
        </button>

        {isLayersOpen && (
          <div className="p-3 pt-0 space-y-2 max-h-[300px] overflow-y-auto">
            {/* Security Dropdown */}
            <div>
              <button
                onClick={() => setActiveSection(activeSection === "security" ? null : "security")}
                className={cn(
                  "w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors",
                  activeLayers.security.length > 0 
                    ? "bg-red-500/10 text-red-400 border border-red-500/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border"
                )}
              >
                <span className="flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5" />
                  Security
                  {activeLayers.security.length > 0 && (
                    <span className="px-1 py-0.5 text-[9px] bg-red-500/20 rounded">{activeLayers.security.length}</span>
                  )}
                </span>
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeSection === "security" && "rotate-180")} />
              </button>
              {activeSection === "security" && (
                <div className="mt-1 p-2 bg-secondary/30 rounded border border-border grid grid-cols-2 gap-1">
                  {securityOptions.map((option) => {
                    const Icon = option.icon
                    const isActive = activeLayers.security.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        onClick={() => toggleSecurityLayer(option.value)}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 text-[10px] rounded transition-colors",
                          isActive
                            ? "bg-red-500/20 text-red-400 border border-red-500/30"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Military Dropdown */}
            <div>
              <button
                onClick={() => setActiveSection(activeSection === "military" ? null : "military")}
                className={cn(
                  "w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors",
                  activeLayers.military.length > 0 
                    ? "bg-orange-500/10 text-orange-400 border border-orange-500/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border"
                )}
              >
                <span className="flex items-center gap-2">
                  <Target className="h-3.5 w-3.5" />
                  Military
                  {activeLayers.military.length > 0 && (
                    <span className="px-1 py-0.5 text-[9px] bg-orange-500/20 rounded">{activeLayers.military.length}</span>
                  )}
                </span>
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeSection === "military" && "rotate-180")} />
              </button>
              {activeSection === "military" && (
                <div className="mt-1 p-2 bg-secondary/30 rounded border border-border grid grid-cols-2 gap-1">
                  {militaryOptions.map((option) => {
                    const Icon = option.icon
                    const isActive = activeLayers.military.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        onClick={() => toggleMilitaryLayer(option.value)}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 text-[10px] rounded transition-colors",
                          isActive
                            ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Environment Dropdown */}
            <div>
              <button
                onClick={() => setActiveSection(activeSection === "environment" ? null : "environment")}
                className={cn(
                  "w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors",
                  activeLayers.environment.length > 0 
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border"
                )}
              >
                <span className="flex items-center gap-2">
                  <Leaf className="h-3.5 w-3.5" />
                  Environment
                  {activeLayers.environment.length > 0 && (
                    <span className="px-1 py-0.5 text-[9px] bg-teal-500/20 rounded">{activeLayers.environment.length}</span>
                  )}
                </span>
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeSection === "environment" && "rotate-180")} />
              </button>
              {activeSection === "environment" && (
                <div className="mt-1 p-2 bg-secondary/30 rounded border border-border grid grid-cols-2 gap-1">
                  {environmentOptions.map((option) => {
                    const Icon = option.icon
                    const isActive = activeLayers.environment.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        onClick={() => toggleEnvironmentLayer(option.value)}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 text-[10px] rounded transition-colors",
                          isActive
                            ? "bg-teal-500/20 text-teal-400 border border-teal-500/30"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Monitoring Dropdown */}
            <div>
              <button
                onClick={() => setActiveSection(activeSection === "monitoring" ? null : "monitoring")}
                className={cn(
                  "w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors",
                  activeLayers.monitoring.length > 0 
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border"
                )}
              >
                <span className="flex items-center gap-2">
                  <Camera className="h-3.5 w-3.5" />
                  Monitoring
                  {activeLayers.monitoring.length > 0 && (
                    <span className="px-1 py-0.5 text-[9px] bg-cyan-500/20 rounded">{activeLayers.monitoring.length}</span>
                  )}
                </span>
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeSection === "monitoring" && "rotate-180")} />
              </button>
              {activeSection === "monitoring" && (
                <div className="mt-1 p-2 bg-secondary/30 rounded border border-border grid grid-cols-2 gap-1">
                  {monitoringOptions.map((option) => {
                    const Icon = option.icon
                    const isActive = activeLayers.monitoring.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        onClick={() => toggleMonitoringLayer(option.value)}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 text-[10px] rounded transition-colors",
                          isActive
                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
