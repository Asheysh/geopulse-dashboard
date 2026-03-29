"use client"

import { useState, useCallback, useRef } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { NewsPanel } from "@/components/dashboard/news-panel"
import { MapPanel } from "@/components/dashboard/map-panel"
import { LocationDetailsPanel } from "@/components/dashboard/location-details-panel"
import { MonitorSection } from "@/components/dashboard/monitor-section"
import { useNews, useEvents } from "@/hooks/use-dashboard-data"
import type { NewsItem, ViewMode, TimeRange, ActiveLayers, SelectedState } from "@/lib/types"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function DashboardPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("india")
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null)
  const [isMonitorExpanded, setIsMonitorExpanded] = useState(false)
  const [timeRange, setTimeRange] = useState<TimeRange>("24h")
  const [activeLayers, setActiveLayers] = useState<ActiveLayers>({
    security: [],
    military: [],
    environment: [],
    monitoring: []
  })
  const [selectedStateData, setSelectedStateData] = useState<SelectedState | null>(null)
  const monitorRef = useRef<HTMLDivElement>(null)
  
  // Fetch data using SWR hooks
  const { news, isLoading: newsLoading } = useNews()
  const { events, isLoading: eventsLoading } = useEvents(viewMode)
  
  const handleSelectNews = useCallback((newsItem: NewsItem) => {
    setSelectedNews(newsItem)
  }, [])
  
  const handleViewModeChange = useCallback((mode: ViewMode) => {
    setViewMode(mode)
    setSelectedNews(null)
    setSelectedStateData(null)
  }, [])

  const handleStateSelect = useCallback((state: SelectedState | null) => {
    setSelectedStateData(state)
    if (state) {
      setSelectedNews(null) // Clear news selection when a state is selected
    }
  }, [])

  const scrollToMonitor = () => {
    setIsMonitorExpanded(true)
    setTimeout(() => {
      monitorRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }
  
  return (
    <div className="h-screen flex flex-col bg-background overflow-y-auto">
      {/* Header */}
      <DashboardHeader />
      
      {/* Main Dashboard Grid */}
      <main className="flex-1 flex overflow-hidden min-h-[calc(100vh-8rem)]">
        {/* Left Panel - Insights */}
        <aside className="w-80 flex-shrink-0 overflow-hidden">
          <NewsPanel 
            news={news}
            isLoading={newsLoading}
            onSelectNews={handleSelectNews}
            selectedNewsId={selectedNews?.id || null}
            timeRange={timeRange}
            onTimeRangeChange={setTimeRange}
            activeLayers={activeLayers}
            onLayersChange={setActiveLayers}
          />
        </aside>
        
        {/* Center Panel - Map */}
        <section className="flex-1 overflow-hidden">
          <MapPanel 
            events={events}
            selectedNews={selectedNews}
            viewMode={viewMode}
            onViewModeChange={handleViewModeChange}
            isLoading={eventsLoading}
            activeLayers={activeLayers}
            onStateSelect={handleStateSelect}
          />
        </section>
        
        {/* Right Panel - Location Details */}
        <aside className="w-80 flex-shrink-0 overflow-hidden">
          <LocationDetailsPanel 
            viewMode={viewMode}
            selectedLocation={selectedNews ? {
              name: selectedNews.location,
              coordinates: selectedNews.coordinates
            } : null}
            selectedState={selectedStateData}
          />
        </aside>
      </main>
      
      {/* Scroll to Monitor Button */}
      <div className="h-10 bg-card/80 border-t border-border flex items-center justify-center">
        <button
          onClick={scrollToMonitor}
          className="flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          <span>Open Monitor Center</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>

      {/* Monitor Section - Scrollable Bottom Area */}
      <div 
        ref={monitorRef}
        className={`transition-all duration-300 ${isMonitorExpanded ? "min-h-[600px]" : "h-0 overflow-hidden"}`}
      >
        {isMonitorExpanded && (
          <>
            {/* Collapse Button */}
            <div className="h-10 bg-card border-t border-border flex items-center justify-between px-4">
              <span className="text-sm font-medium text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Monitor Center - Live Intelligence Feed
              </span>
              <button
                onClick={() => setIsMonitorExpanded(false)}
                className="flex items-center gap-2 px-3 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Collapse</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
            
            {/* Monitor Content */}
            <div className="h-[550px]">
              <MonitorSection />
            </div>
          </>
        )}
      </div>
      
      {/* Bottom Status Bar */}
      <footer className="h-8 bg-card/80 border-t border-border flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Systems Operational
          </span>
          <span>|</span>
          <span>News Sources: 15 Active</span>
          <span>|</span>
          <span>Data Latency: {"<"}500ms</span>
        </div>
        
        <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
          <span>Mode: {viewMode === "india" ? "India Focus" : viewMode === "south-asia" ? "South Asia" : "World View"}</span>
          <span>|</span>
          <span>Events: {events.length}</span>
          <span>|</span>
          <span className="text-primary font-medium">GEO PULSE v1.0</span>
        </div>
      </footer>
    </div>
  )
}
