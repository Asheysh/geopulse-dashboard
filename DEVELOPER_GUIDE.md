# GEO PULSE - Developer Guide

A comprehensive India-focused geopolitical intelligence dashboard with real-time monitoring, interactive maps, live feeds, and data visualization.

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [Core Components](#core-components)
3. [API Routes](#api-routes)
4. [Types & Interfaces](#types--interfaces)
5. [Adding Live Video Feeds](#adding-live-video-feeds)
6. [Adding Camera Feeds](#adding-camera-feeds)
7. [Adding External APIs](#adding-external-apis)
8. [Customizing the Map](#customizing-the-map)
9. [Adding News Sources](#adding-news-sources)
10. [Layer System](#layer-system)
11. [State Boundaries](#state-boundaries)
12. [Map Fullscreen Mode](#map-fullscreen-mode)
13. [Collapsible UI Sections](#collapsible-ui-sections)
14. [Environment Variables](#environment-variables)

---

## Project Structure

```
/app
├── page.tsx                    # Main dashboard page (entry point)
├── layout.tsx                  # Root layout with metadata
├── globals.css                 # Global styles and Tailwind config
└── api/
    ├── news/route.ts           # News data API endpoint
    ├── events/route.ts         # Map events API endpoint
    └── summary/route.ts        # Intelligence summary API endpoint

/components
├── dashboard/
│   ├── header.tsx              # Top navigation header
│   ├── map-panel.tsx           # Interactive map with Leaflet (MAIN MAP)
│   ├── news-panel.tsx          # Left sidebar with news & layer controls
│   ├── location-details-panel.tsx  # Right sidebar with location info
│   ├── monitor-section.tsx     # Bottom monitor center (LIVE FEEDS)
│   └── intelligence-panel.tsx  # Intelligence summary display
├── theme-provider.tsx          # Dark/light theme provider
└── ui/                         # shadcn/ui components

/hooks
├── use-dashboard-data.ts       # SWR hooks for data fetching
├── use-mobile.ts               # Mobile detection hook
└── use-toast.ts                # Toast notifications

/lib
├── types.ts                    # TypeScript interfaces
└── utils.ts                    # Utility functions (cn, etc.)
```

---

## Core Components

### 1. Main Page (`/app/page.tsx`)
**Purpose:** Orchestrates the entire dashboard layout and state management.

**Key State Variables:**
- `viewMode`: "india" | "south-asia" | "world"
- `selectedNews`: Currently selected news item
- `activeLayers`: Active map layer filters
- `selectedStateData`: Selected Indian state info
- `isMonitorExpanded`: Monitor section visibility

**To Modify:** Edit this file to change the overall dashboard layout or add new panels.

---

### 2. Map Panel (`/components/dashboard/map-panel.tsx`)
**Purpose:** Interactive Leaflet map with India state boundaries, event markers, and layer controls.

**Key Features:**
- State boundary toggle (line ~214: `showStateBoundaries`)
- Event markers with popups
- Zoom/location controls
- Layer item markers

**To Add New Map Features:**
```typescript
// Add new state variable (around line 210)
const [newFeature, setNewFeature] = useState(false)

// Add corresponding UI toggle (around line 650)
<button onClick={() => setNewFeature(!newFeature)}>
  Toggle Feature
</button>
```

---

### 3. Monitor Section (`/components/dashboard/monitor-section.tsx`)
**Purpose:** Live feeds, news channels, webcams, market data, and intelligence tabs.

**Location of Key Data (line numbers):**
- **News Channels:** Lines 82-91 (`newsChannels` array)
- **Live Cameras:** Lines 94-101 (`liveCams` array)
- **Weather Data:** Lines 104-109 (`weatherData`)
- **Market Indices:** Lines 247-252 (`marketIndices`)
- **Crypto Data:** Lines 291-308

---

### 4. News Panel (`/components/dashboard/news-panel.tsx`)
**Purpose:** Left sidebar showing news feed and layer filter controls.

**Key Props:**
- `news`: Array of news items
- `activeLayers`: Current active layers
- `onLayersChange`: Callback to update layers

---

### 5. Location Details Panel (`/components/dashboard/location-details-panel.tsx`)
**Purpose:** Right sidebar showing selected location/state details.

**Key Props:**
- `viewMode`: Current map view
- `selectedLocation`: Selected news location
- `selectedState`: Selected Indian state

---

## API Routes

### News API (`/app/api/news/route.ts`)

**Endpoint:** `GET /api/news`

**Response:**
```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id": "news-1",
      "title": "News Title",
      "description": "Description",
      "source": "Source Name",
      "category": "politics|economy|security|environment",
      "risk": "low|medium|high",
      "region": "india|asia",
      "location": "City Name",
      "coordinates": { "lat": 28.6139, "lng": 77.2090 },
      "timestamp": "ISO Date",
      "timeAgo": "5m ago"
    }
  ]
}
```

**To Add Real API Integration:**
```typescript
// Replace mock data with actual API call (around line 150)
export async function GET() {
  // Option 1: Fetch from external news API
  const response = await fetch('https://your-news-api.com/api/news', {
    headers: {
      'Authorization': `Bearer ${process.env.NEWS_API_KEY}`
    }
  })
  const data = await response.json()
  
  // Transform data to match expected format
  const news = data.articles.map((item, index) => ({
    id: `news-${index}`,
    title: item.title,
    description: item.description,
    // ... map other fields
  }))
  
  return NextResponse.json({ success: true, count: news.length, data: news })
}
```

---

### Events API (`/app/api/events/route.ts`)

**Endpoint:** `GET /api/events?region=india|south-asia|world`

**Response:**
```json
{
  "success": true,
  "region": "india",
  "count": 10,
  "data": [
    {
      "id": "evt-1",
      "title": "Event Title",
      "description": "Description",
      "location": "Location Name",
      "coordinates": { "lat": 28.6139, "lng": 77.2090 },
      "risk": "low|medium|high",
      "category": "politics|economy|security|environment",
      "timestamp": "ISO Date"
    }
  ]
}
```

---

### Summary API (`/app/api/summary/route.ts`)

**Endpoint:** `GET /api/summary`

Returns intelligence summaries, economic indicators, and environmental alerts.

---

## Types & Interfaces (`/lib/types.ts`)

### Core Types
```typescript
// News Item
interface NewsItem {
  id: string
  title: string
  description: string
  source: string
  category: "politics" | "economy" | "security" | "environment"
  risk: "low" | "medium" | "high"
  region: "india" | "asia"
  location: string
  coordinates: { lat: number; lng: number }
  timestamp: string
  timeAgo: string
}

// Map Event
interface MapEvent {
  id: string
  title: string
  description: string
  location: string
  coordinates: { lat: number; lng: number }
  risk: "low" | "medium" | "high"
  category: "politics" | "economy" | "security" | "environment"
  timestamp: string
  layerType?: MapLayerType
}

// Layer Types
type SecurityLayerType = "conflict-zones" | "terrorism" | "cyber-threats" | "critical-alerts"
type MilitaryLayerType = "military-threats" | "military-bases" | "nuclear-bases" | "ai-detected"
type EnvironmentLayerType = "earthquake" | "fire" | "hurricane" | "flood" | "storm" | "volcano"
type MonitoringLayerType = "webcams" | "satellites"
```

---

## Adding Live Video Feeds

### Location: `/components/dashboard/monitor-section.tsx`

### Step 1: Add to News Channels Array (Line 82)
```typescript
const newsChannels: NewsChannel[] = [
  // Existing channels...
  
  // ADD YOUR NEW CHANNEL HERE:
  { 
    id: "9",                          // Unique ID
    name: "Your Channel Name",        // Display name
    youtubeId: "YOUTUBE_VIDEO_ID",    // YouTube video/stream ID
    language: "English"               // Language label
  },
]
```

### Step 2: Finding YouTube Video ID
- YouTube URL: `https://www.youtube.com/watch?v=gCNeDWCI0vo`
- Video ID: `gCNeDWCI0vo` (the part after `v=`)
- For live streams, use the same format

### Step 3: The iframe embed (already implemented at line ~462)
```typescript
<iframe
  src={`https://www.youtube.com/embed/${selectedChannel.youtubeId}?autoplay=1&mute=1`}
  className="w-full h-full"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>
```

---

## Adding Camera Feeds

### Location: `/components/dashboard/monitor-section.tsx`

### Step 1: Add to Live Cams Array (Line 94)
```typescript
const liveCams: LiveCam[] = [
  // Existing cameras...
  
  // ADD YOUR NEW CAMERA HERE:
  { 
    id: "7",                              // Unique ID
    title: "Camera Title",                // Display title
    location: "City Name",                // Location label
    youtubeId: "YOUTUBE_STREAM_ID",       // YouTube live stream ID
    viewers: "1.5K",                      // Viewer count display
    isLive: true                          // Live status
  },
]
```

### Step 2: Camera Interface
```typescript
interface LiveCam {
  id: string
  title: string
  location: string
  youtubeId: string
  viewers: string
  isLive: boolean
}
```

### Using Non-YouTube Streams
If you want to use RTSP, HLS, or other stream types, modify the iframe:

```typescript
// For HLS streams (around line 462)
// Replace iframe with video player:
import Hls from 'hls.js'

// In component:
<video
  ref={videoRef}
  src="https://your-hls-stream.m3u8"
  controls
  autoPlay
  muted
/>
```

---

## Adding External APIs

### Step 1: Create Environment Variable
Add to `.env.local`:
```
NEWS_API_KEY=your_api_key_here
WEATHER_API_KEY=your_weather_api_key
CUSTOM_API_URL=https://api.example.com
```

### Step 2: Create New API Route
Create `/app/api/your-endpoint/route.ts`:
```typescript
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const response = await fetch(process.env.CUSTOM_API_URL!, {
      headers: {
        'Authorization': `Bearer ${process.env.NEWS_API_KEY}`
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    })
    
    const data = await response.json()
    
    return NextResponse.json({
      success: true,
      data: data
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}
```

### Step 3: Create Hook for Data Fetching
Add to `/hooks/use-dashboard-data.ts`:
```typescript
export function useCustomData() {
  const { data, error, isLoading, mutate } = useSWR<YourDataType>(
    "/api/your-endpoint",
    fetcher,
    {
      refreshInterval: 60000, // Refresh every minute
      revalidateOnFocus: true
    }
  )
  
  return {
    data: data?.data || null,
    isLoading,
    isError: error,
    refresh: mutate
  }
}
```

### Step 4: Use in Component
```typescript
import { useCustomData } from "@/hooks/use-dashboard-data"

function MyComponent() {
  const { data, isLoading } = useCustomData()
  
  if (isLoading) return <Spinner />
  return <div>{data.someField}</div>
}
```

---

## Customizing the Map

### Location: `/components/dashboard/map-panel.tsx`

### Change Map Tiles (Line ~257)
```typescript
const mapTileLayers = {
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: "CartoDB"
  },
  // Add custom tile provider:
  custom: {
    url: "https://your-tile-server/{z}/{x}/{y}.png",
    attribution: "Your Attribution"
  }
}
```

### Add Custom Markers (around line 450)
```typescript
// Create custom icon
const customIcon = L.divIcon({
  className: 'custom-marker',
  html: `<div class="w-4 h-4 bg-blue-500 rounded-full"></div>`,
  iconSize: [16, 16]
})

// Add marker
L.marker([lat, lng], { icon: customIcon })
  .addTo(mapRef.current)
  .bindPopup('Marker content')
```

### Change Default View (Line ~240)
```typescript
const defaultCenter: [number, number] = [20.5937, 78.9629] // India center
const defaultZoom = 5
```

---

## Adding News Sources

### Location: `/app/api/news/route.ts`

### Add to Mock Data (Line ~66)
```typescript
const mockNewsData = [
  // ADD NEW NEWS ITEMS:
  {
    title: "Your News Title",
    description: "Detailed description of the news item",
    source: "Source Name",
    region: "india"  // or "asia"
  },
  // ... existing items
]
```

### City Coordinates for Location Mapping (Line ~10)
```typescript
const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  // ADD NEW CITIES:
  "YourCity": { lat: 28.1234, lng: 77.5678 },
  // ... existing cities
}
```

### Risk Classification Keywords (Line ~5)
```typescript
const HIGH_RISK_KEYWORDS = ["attack", "war", /* add more */]
const MEDIUM_RISK_KEYWORDS = ["protest", "tension", /* add more */]
```

---

## Layer System

### Location: `/lib/types.ts` and `/components/dashboard/news-panel.tsx`

### Available Layer Types
```typescript
// Security Layers
"conflict-zones" | "terrorism" | "cyber-threats" | "critical-alerts"

// Military Layers
"military-threats" | "military-bases" | "nuclear-bases" | "ai-detected"

// Environment Layers
"earthquake" | "fire" | "hurricane" | "flood" | "storm" | "volcano"

// Monitoring Layers
"webcams" | "satellites"
```

### Adding a New Layer Type

**Step 1:** Add type to `/lib/types.ts`:
```typescript
export type CustomLayerType = "new-layer-1" | "new-layer-2"
export type MapLayerType = SecurityLayerType | MilitaryLayerType | EnvironmentLayerType | MonitoringLayerType | CustomLayerType
```

**Step 2:** Add layer data in `/components/dashboard/news-panel.tsx`:
```typescript
const customLayers = [
  { id: "new-layer-1", label: "New Layer 1", icon: <YourIcon /> },
  { id: "new-layer-2", label: "New Layer 2", icon: <YourIcon /> },
]
```

**Step 3:** Add layer items in `/components/dashboard/map-panel.tsx`:
```typescript
const customLayerItems: MapLayerItem[] = [
  {
    id: "custom-1",
    type: "new-layer-1",
    title: "Custom Item",
    description: "Description",
    location: "Location",
    coordinates: { lat: 28.6139, lng: 77.2090 },
    risk: "medium"
  }
]
```

---

## State Boundaries

### Location: `/components/dashboard/map-panel.tsx`

### Toggle Control (Line ~214)
```typescript
const [showStateBoundaries, setShowStateBoundaries] = useState(true)
```

### State Border Styling (Line ~290)
```typescript
style: (feature) => ({
  fillColor: "rgba(59, 130, 246, 0.05)",  // Fill color
  fillOpacity: 0.1,                        // Fill opacity
  color: "#f97316",                        // Border color (orange)
  weight: 1.5,                             // Border thickness
  opacity: 0.7,                            // Border opacity
  dashArray: "3, 3"                        // Dashed pattern
})
```

### GeoJSON Data
The India states GeoJSON is imported at the top of the file. To modify or update:
1. Find/create updated GeoJSON for India states
2. Replace the import or data source

---

## Map Fullscreen Mode

### Location: `/components/dashboard/map-panel.tsx`

### State & Refs (Lines 215-216)
```typescript
const [isFullscreen, setIsFullscreen] = useState(false)
const mapPanelRef = useRef<HTMLDivElement>(null)
```

### Toggle Function (Lines 218-236)
```typescript
const toggleFullscreen = useCallback(() => {
  if (!mapPanelRef.current) return
  
  if (!document.fullscreenElement) {
    mapPanelRef.current.requestFullscreen()
      .then(() => setIsFullscreen(true))
      .catch((err) => console.error("Fullscreen error:", err))
  } else {
    document.exitFullscreen()
      .then(() => setIsFullscreen(false))
      .catch((err) => console.error("Exit fullscreen error:", err))
  }
}, [])
```

### Button Location (Lines 743-758)
The fullscreen button is in the bottom-right corner of the map, next to the event count display.

### Usage
- Click the Maximize2 icon to enter fullscreen
- Click Minimize2 icon or press ESC to exit fullscreen
- The component listens for `fullscreenchange` events to sync state when using ESC key

---

## Collapsible UI Sections

### News Panel (Left Sidebar)

**Location:** `/components/dashboard/news-panel.tsx`

**State Variable (Line 82):**
```typescript
const [isNewsOpen, setIsNewsOpen] = useState(true)
```

**Toggle Header (Lines 228-240):**
The news section has a clickable header with:
- AlertTriangle icon
- "News & Alerts" label
- Badge showing filtered news count
- ChevronDown icon that rotates when expanded

**Map Layers Section:**
- State: `isLayersOpen` (Line 81)
- Also collapsible with similar toggle pattern

### To Add New Collapsible Section:
```typescript
// 1. Add state
const [isSectionOpen, setIsSectionOpen] = useState(true)

// 2. Add toggle header
<button
  onClick={() => setIsSectionOpen(!isSectionOpen)}
  className="w-full p-3 flex items-center justify-between"
>
  <span>Section Title</span>
  <ChevronDown className={cn("h-4 w-4 transition-transform", isSectionOpen && "rotate-180")} />
</button>

// 3. Conditional content
{isSectionOpen && (
  <div>Section content here</div>
)}
```

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
# News API (optional - for real news integration)
NEWS_API_KEY=your_news_api_key

# Weather API (optional)
WEATHER_API_KEY=your_weather_api_key

# Database (optional - for persistent storage)
DATABASE_URL=your_database_url

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### Accessing in Code
```typescript
// Server-side (API routes, server components)
const apiKey = process.env.NEWS_API_KEY

// Client-side (must be prefixed with NEXT_PUBLIC_)
const gaId = process.env.NEXT_PUBLIC_GA_ID
```

---

## Quick Reference

| Task | File | Line (approx) |
|------|------|---------------|
| Add YouTube news channel | `monitor-section.tsx` | 82-91 |
| Add live camera feed | `monitor-section.tsx` | 94-101 |
| Modify map tiles | `map-panel.tsx` | 257 |
| Change map center | `map-panel.tsx` | 270 |
| Add news item | `api/news/route.ts` | 66 |
| Add city coordinates | `api/news/route.ts` | 10 |
| Add map event | `api/events/route.ts` | 5 |
| Toggle state borders | `map-panel.tsx` | 214 |
| State border styling | `map-panel.tsx` | 320 |
| Add new layer type | `lib/types.ts` | 80 |
| Market data | `monitor-section.tsx` | 247 |
| Weather data | `monitor-section.tsx` | 104 |
| Fullscreen toggle | `map-panel.tsx` | 215-236 |
| Fullscreen button UI | `map-panel.tsx` | 743-758 |
| News collapse toggle | `news-panel.tsx` | 82 |
| News collapse UI | `news-panel.tsx` | 228-240 |
| Layers collapse toggle | `news-panel.tsx` | 81 |

---

## Support

For additional help or feature requests, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [SWR Documentation](https://swr.vercel.app/)
