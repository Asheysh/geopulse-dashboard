"use client"

import { Activity, Globe, Shield, Radio, Search, RefreshCw, Bell, MessageSquare, Calendar, HelpCircle, X, Send, AlertTriangle, TrendingUp } from "lucide-react"
import { useEffect, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface DashboardHeaderProps {
  onRefreshMap?: () => void
  onSearch?: (query: string) => void
}

export function DashboardHeader({ onRefreshMap, onSearch }: DashboardHeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>("")
  const [isLive, setIsLive] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState("")
  const [feedbackEmail, setFeedbackEmail] = useState("")
  const [feedbackSent, setFeedbackSent] = useState(false)
  const [date, setDate] = useState<Date | undefined>(new Date())
  
  const alertCount = 7 // Mock alert count for current country
  
  // Global risk level (mock data)
  const globalRiskLevel = 68
  const riskTrend = "rising"
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }))
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsLive(prev => !prev)
    }, 1000)
    return () => clearInterval(blinkInterval)
  }, [])
  
  const handleRefresh = useCallback(() => {
    setIsRefreshing(true)
    onRefreshMap?.()
    setTimeout(() => setIsRefreshing(false), 1000)
  }, [onRefreshMap])
  
  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch?.(searchQuery)
    }
  }, [searchQuery, onSearch])
  
  const handleFeedbackSubmit = useCallback(() => {
    // Mock feedback submission
    setFeedbackSent(true)
    setTimeout(() => {
      setFeedbackOpen(false)
      setFeedbackSent(false)
      setFeedbackMessage("")
      setFeedbackEmail("")
    }, 2000)
  }, [])
  
  const getRiskColor = (level: number) => {
    if (level >= 75) return "bg-red-500"
    if (level >= 50) return "bg-amber-500"
    if (level >= 25) return "bg-yellow-500"
    return "bg-green-500"
  }
  
  return (
    <div className="flex flex-col">
      {/* Tagline Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-b border-border py-1.5 px-4">
        <p className="text-center text-xs text-muted-foreground tracking-wide">
          A real-time monitoring system leveraging <span className="text-primary font-medium">OSINT</span> to provide deep, data-driven awareness of geopolitical shifts, risks, and emerging global trends.
        </p>
      </div>
      
      {/* Main Header */}
      <header className="h-14 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-4 gap-4">
        {/* Left Section - Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground tracking-wide">GEO PULSE</span>
              <span className="text-[10px] text-muted-foreground tracking-wider">Global Intelligence</span>
            </div>
          </div>
        </div>
        
        {/* Center Section - Global Risk Bar, Search, Actions */}
        <div className="flex items-center gap-4 flex-1 justify-center">
          {/* Global Risk Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Global Risk</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full transition-all duration-500", getRiskColor(globalRiskLevel))}
                    style={{ width: `${globalRiskLevel}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-foreground">{globalRiskLevel}%</span>
                {riskTrend === "rising" && <TrendingUp className="h-3 w-3 text-red-500" />}
              </div>
            </div>
          </div>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 h-8 pl-8 text-xs bg-secondary/50 border-border focus:border-primary"
              />
            </div>
          </form>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-1">
            {/* Refresh Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleRefresh}
              className="h-8 w-8 p-0"
              title="Refresh Map"
            >
              <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
            </Button>
            
            {/* Alerts Bell */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 relative" title="Alerts">
                  <Bell className="h-4 w-4" />
                  {alertCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                      {alertCount}
                    </span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-3 z-[9999]" align="center">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Bell className="h-4 w-4 text-primary" />
                    Active Alerts - India
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-xs">
                      <span className="font-medium text-red-500">Critical:</span> Cyber threat detected in Mumbai
                    </div>
                    <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-xs">
                      <span className="font-medium text-amber-500">High:</span> Heat wave warning for Delhi NCR
                    </div>
                    <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-xs">
                      <span className="font-medium text-amber-500">High:</span> Flood risk in Assam region
                    </div>
                    <div className="p-2 rounded bg-yellow-500/10 border border-yellow-500/20 text-xs">
                      <span className="font-medium text-yellow-500">Medium:</span> Air quality alert - Chennai
                    </div>
                    <div className="p-2 rounded bg-yellow-500/10 border border-yellow-500/20 text-xs">
                      <span className="font-medium text-yellow-500">Medium:</span> Traffic disruption - Bangalore
                    </div>
                    <div className="p-2 rounded bg-green-500/10 border border-green-500/20 text-xs">
                      <span className="font-medium text-green-500">Low:</span> Infrastructure update - Hyderabad
                    </div>
                    <div className="p-2 rounded bg-green-500/10 border border-green-500/20 text-xs">
                      <span className="font-medium text-green-500">Low:</span> Weather advisory - Kolkata
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            
            {/* Calendar */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" title="Calendar">
                  <Calendar className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 z-[9999]" align="center">
                <CalendarComponent
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            
            {/* Feedback Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0" 
              title="Send Feedback"
              onClick={() => setFeedbackOpen(true)}
            >
              <MessageSquare className="h-4 w-4" />
            </Button>
            
            {/* Help Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0" 
              title="Help"
              onClick={() => setHelpOpen(true)}
            >
              <HelpCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Right Section - Status */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="h-3.5 w-3.5" />
            <span>IST</span>
            <span className="font-mono text-foreground" suppressHydrationWarning>{currentTime}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${isLive ? "bg-accent" : "bg-accent/30"} transition-colors`} />
            <span className="text-xs font-medium text-accent">LIVE</span>
          </div>
          
          <div className="flex items-center gap-2 px-2 py-1 rounded bg-secondary/50 border border-border">
            <Activity className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs text-foreground">Active</span>
          </div>
          
          <div className="flex items-center gap-2 px-2 py-1 rounded bg-secondary/50 border border-border">
            <Radio className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs text-foreground">15 Feeds</span>
          </div>
        </div>
      </header>
      
      {/* Help Dialog */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="max-w-lg z-[9999]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Shield className="h-6 w-6 text-primary" />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">
                GEO PULSE
              </span>
            </DialogTitle>
            <DialogDescription className="sr-only">
              Information about the GEO PULSE monitoring system
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="text-center space-y-3">
              <h3 className="text-lg font-semibold text-foreground">
                Global Geopolitical Intelligence Platform
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This website is developed for <span className="text-primary font-medium">monitoring global geo-politics</span>, news, events, insights and more.
              </p>
            </div>
            
            <div className="border-t border-b border-border py-4 space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground text-center">
                Developed By
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Ashish Som",
                  "Bhavishya Poptani",
                  "Divyansh Naidu",
                  "Nikhil Kumar Patel",
                  "Parv Bhansali"
                ].map((name) => (
                  <div 
                    key={name}
                    className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 border border-border"
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-xs font-bold text-primary-foreground">
                        {name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <Globe className="h-5 w-5 mx-auto mb-1 text-primary" />
                <span className="text-xs text-muted-foreground">OSINT Powered</span>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <Activity className="h-5 w-5 mx-auto mb-1 text-accent" />
                <span className="text-xs text-muted-foreground">Real-time Data</span>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <Shield className="h-5 w-5 mx-auto mb-1 text-primary" />
                <span className="text-xs text-muted-foreground">Risk Analysis</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Feedback Dialog */}
      <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <DialogContent className="max-w-md z-[9999]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Send Feedback
            </DialogTitle>
            <DialogDescription>
              Help us improve GEO PULSE by sharing your thoughts
            </DialogDescription>
          </DialogHeader>
          
          {feedbackSent ? (
            <div className="py-8 text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                <Send className="h-6 w-6 text-green-500" />
              </div>
              <h4 className="font-semibold text-foreground">Thank You!</h4>
              <p className="text-sm text-muted-foreground">Your feedback has been received.</p>
            </div>
          ) : (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Message <span className="text-red-500">*</span>
                </label>
                <Textarea
                  placeholder="Share your feedback, suggestions, or report issues..."
                  value={feedbackMessage}
                  onChange={(e) => setFeedbackMessage(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Email <span className="text-muted-foreground text-xs">(optional)</span>
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={feedbackEmail}
                  onChange={(e) => setFeedbackEmail(e.target.value)}
                />
              </div>
              
              <Button 
                onClick={handleFeedbackSubmit}
                disabled={!feedbackMessage.trim()}
                className="w-full"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Feedback
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
