"use client"

import { TrendingUp, TrendingDown, AlertCircle, Shield, Eye, CheckCircle, Clock, Droplets, Wind, ThermometerSun } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SummaryData, ViewMode } from "@/lib/types"

const alertLevelConfig = {
  "stable": { label: "STABLE", color: "text-emerald-400", bg: "bg-emerald-500/20", border: "border-emerald-500/30", glow: "shadow-emerald-500/20" },
  "watch": { label: "WATCH", color: "text-amber-400", bg: "bg-amber-500/20", border: "border-amber-500/30", glow: "shadow-amber-500/20" },
  "high-alert": { label: "HIGH ALERT", color: "text-red-400", bg: "bg-red-500/20", border: "border-red-500/30", glow: "shadow-red-500/20" }
}

interface IntelligencePanelProps {
  summary: SummaryData | null
  isLoading: boolean
  viewMode: ViewMode
}

export function IntelligencePanel({ summary, isLoading, viewMode }: IntelligencePanelProps) {
  if (isLoading || !summary) {
    return (
      <div className="h-full flex flex-col bg-card border-l border-border">
        <div className="flex items-center justify-center h-full">
          <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }
  
  const indiaAlert = alertLevelConfig[summary.india.alertLevel]
  const asiaAlert = alertLevelConfig[summary.asia.alertLevel]
  
  return (
    <div className="h-full flex flex-col bg-card border-l border-border overflow-hidden">
      {/* Panel Header */}
      <div className="p-3 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground tracking-wide">INTELLIGENCE BRIEF</h2>
        <p className="text-[10px] text-muted-foreground mt-0.5">Real-time analysis & indicators</p>
      </div>
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* India Intelligence Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-primary tracking-wide">INDIA STATUS</h3>
            <span className={cn(
              "px-2 py-0.5 text-[10px] font-bold rounded border shadow-lg",
              indiaAlert.bg, indiaAlert.color, indiaAlert.border, indiaAlert.glow
            )}>
              {indiaAlert.label}
            </span>
          </div>
          
          {/* Stability Index */}
          <div className="p-2 bg-secondary/30 rounded border border-border">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-muted-foreground">Stability Index</span>
              <span className="text-sm font-mono text-foreground">{summary.india.stabilityIndex}%</span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all",
                  summary.india.stabilityIndex >= 70 ? "bg-emerald-500" :
                  summary.india.stabilityIndex >= 40 ? "bg-amber-500" : "bg-red-500"
                )}
                style={{ width: `${summary.india.stabilityIndex}%` }}
              />
            </div>
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 bg-red-500/10 rounded border border-red-500/20 text-center">
              <AlertCircle className="h-3.5 w-3.5 text-red-400 mx-auto mb-1" />
              <span className="text-lg font-bold text-red-400">{summary.india.keyMetrics.activeAlerts}</span>
              <p className="text-[9px] text-muted-foreground">Active</p>
            </div>
            <div className="p-2 bg-amber-500/10 rounded border border-amber-500/20 text-center">
              <Eye className="h-3.5 w-3.5 text-amber-400 mx-auto mb-1" />
              <span className="text-lg font-bold text-amber-400">{summary.india.keyMetrics.watchItems}</span>
              <p className="text-[9px] text-muted-foreground">Watch</p>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-center">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-400 mx-auto mb-1" />
              <span className="text-lg font-bold text-emerald-400">{summary.india.keyMetrics.stableAreas}</span>
              <p className="text-[9px] text-muted-foreground">Stable</p>
            </div>
          </div>
          
          {/* Summary Text */}
          <div className="p-2 bg-secondary/20 rounded border border-border">
            <p className="text-xs text-muted-foreground leading-relaxed">
              {summary.india.summary}
            </p>
          </div>
        </div>
        
        {/* Asia Overview Section */}
        {(viewMode === "south-asia" || viewMode === "asia") && (
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-accent tracking-wide">ASIA OVERVIEW</h3>
              <span className={cn(
                "px-2 py-0.5 text-[10px] font-bold rounded border shadow-lg",
                asiaAlert.bg, asiaAlert.color, asiaAlert.border, asiaAlert.glow
              )}>
                {asiaAlert.label}
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 bg-red-500/10 rounded border border-red-500/20 text-center">
                <span className="text-lg font-bold text-red-400">{summary.asia.keyMetrics.activeAlerts}</span>
                <p className="text-[9px] text-muted-foreground">Alerts</p>
              </div>
              <div className="p-2 bg-amber-500/10 rounded border border-amber-500/20 text-center">
                <span className="text-lg font-bold text-amber-400">{summary.asia.keyMetrics.watchItems}</span>
                <p className="text-[9px] text-muted-foreground">Watch</p>
              </div>
              <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-center">
                <span className="text-lg font-bold text-emerald-400">{summary.asia.keyMetrics.stableAreas}</span>
                <p className="text-[9px] text-muted-foreground">Stable</p>
              </div>
            </div>
            
            <div className="p-2 bg-secondary/20 rounded border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                {summary.asia.summary}
              </p>
            </div>
          </div>
        )}
        
        {/* Economic Indicators */}
        <div className="space-y-2 pt-2 border-t border-border">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
            ECONOMIC INDICATORS
          </h3>
          
          <div className="grid grid-cols-2 gap-2">
            <EconomicCard 
              label="SENSEX" 
              value={summary.economicIndicators.sensex.value.toLocaleString()} 
              change={summary.economicIndicators.sensex.change}
              trend={summary.economicIndicators.sensex.trend}
            />
            <EconomicCard 
              label="NIFTY" 
              value={summary.economicIndicators.nifty.value.toLocaleString()} 
              change={summary.economicIndicators.nifty.change}
              trend={summary.economicIndicators.nifty.trend}
            />
            <EconomicCard 
              label="USD/INR" 
              value={summary.economicIndicators.usdInr.value.toFixed(2)} 
              change={summary.economicIndicators.usdInr.change}
              trend={summary.economicIndicators.usdInr.trend}
            />
            <EconomicCard 
              label="BRENT" 
              value={`$${summary.economicIndicators.crudeBrent.value.toFixed(2)}`} 
              change={summary.economicIndicators.crudeBrent.change}
              trend={summary.economicIndicators.crudeBrent.trend}
            />
          </div>
        </div>
        
        {/* Environmental Alerts */}
        <div className="space-y-2 pt-2 border-t border-border">
          <h3 className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1">
            <ThermometerSun className="h-3.5 w-3.5 text-accent" />
            ENVIRONMENTAL ALERTS
          </h3>
          
          <div className="space-y-2">
            {summary.environmentalAlerts.map((alert, index) => (
              <div key={index} className="p-2 bg-secondary/30 rounded border border-border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-foreground flex items-center gap-1">
                    {alert.type === "Air Quality" ? <Wind className="h-3 w-3" /> : <Droplets className="h-3 w-3" />}
                    {alert.type}
                  </span>
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded",
                    alert.severity === "Severe" ? "bg-red-500/20 text-red-400" :
                    alert.severity === "Moderate" ? "bg-amber-500/20 text-amber-400" :
                    "bg-emerald-500/20 text-emerald-400"
                  )}>
                    {alert.severity}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>{alert.location}</span>
                  {alert.aqi && <span className="font-mono">AQI: {alert.aqi}</span>}
                  {alert.windSpeed && <span className="font-mono">{alert.windSpeed}</span>}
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
            <Clock className="h-3 w-3" />
            Updated: {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
          </span>
          <span className="flex items-center gap-1">
            <Shield className="h-3 w-3 text-primary" />
            Secure Channel
          </span>
        </div>
      </div>
    </div>
  )
}

function EconomicCard({ label, value, change, trend }: { label: string; value: string; change: number; trend: "up" | "down" }) {
  const isPositive = trend === "up"
  
  return (
    <div className="p-2 bg-secondary/30 rounded border border-border">
      <span className="text-[10px] text-muted-foreground">{label}</span>
      <div className="flex items-center justify-between mt-0.5">
        <span className="text-sm font-mono font-medium text-foreground">{value}</span>
        <span className={cn(
          "flex items-center gap-0.5 text-[10px] font-medium",
          isPositive ? "text-emerald-400" : "text-red-400"
        )}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(change).toFixed(2)}%
        </span>
      </div>
    </div>
  )
}
