"use client"

import { useEffect, useRef, useState, useMemo, useCallback } from "react"
import { Map, Globe, Crosshair, ZoomIn, ZoomOut, Layers, Maximize2, Minimize2, Navigation, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MapEvent, ViewMode, NewsItem, ActiveLayers, MapLayerItem } from "@/lib/types"

// Map style configurations
type MapStyle = "dark" | "light" | "satellite"

const mapTileLayers: Record<MapStyle, { url: string; attribution: string }> = {
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  light: {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>'
  }
}

// India state boundaries GeoJSON
const indiaStatesGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    { type: "Feature" as const, properties: { name: "Jammu & Kashmir", code: "JK" }, geometry: { type: "Polygon" as const, coordinates: [[[74.0, 32.5], [76.0, 32.5], [78.0, 34.0], [78.5, 35.5], [77.0, 36.0], [75.0, 35.0], [74.0, 34.0], [74.0, 32.5]]] } },
    { type: "Feature" as const, properties: { name: "Himachal Pradesh", code: "HP" }, geometry: { type: "Polygon" as const, coordinates: [[[76.0, 31.0], [78.0, 31.0], [78.5, 32.5], [77.5, 33.0], [76.0, 32.5], [75.5, 31.5], [76.0, 31.0]]] } },
    { type: "Feature" as const, properties: { name: "Punjab", code: "PB" }, geometry: { type: "Polygon" as const, coordinates: [[[74.0, 30.0], [76.0, 30.0], [76.5, 31.5], [76.0, 32.0], [74.5, 32.0], [73.5, 31.0], [74.0, 30.0]]] } },
    { type: "Feature" as const, properties: { name: "Uttarakhand", code: "UK" }, geometry: { type: "Polygon" as const, coordinates: [[[78.0, 29.0], [80.0, 29.0], [81.0, 30.5], [80.0, 31.0], [78.5, 31.5], [77.5, 30.5], [78.0, 29.0]]] } },
    { type: "Feature" as const, properties: { name: "Haryana", code: "HR" }, geometry: { type: "Polygon" as const, coordinates: [[[75.5, 28.0], [77.0, 28.0], [77.5, 29.5], [77.0, 30.5], [76.0, 30.5], [75.0, 29.5], [75.5, 28.0]]] } },
    { type: "Feature" as const, properties: { name: "Delhi", code: "DL" }, geometry: { type: "Polygon" as const, coordinates: [[[76.8, 28.4], [77.3, 28.4], [77.4, 28.9], [77.0, 28.9], [76.8, 28.4]]] } },
    { type: "Feature" as const, properties: { name: "Rajasthan", code: "RJ" }, geometry: { type: "Polygon" as const, coordinates: [[[69.5, 24.0], [76.0, 24.0], [77.0, 27.0], [76.5, 30.0], [73.0, 30.0], [69.5, 27.0], [69.5, 24.0]]] } },
    { type: "Feature" as const, properties: { name: "Uttar Pradesh", code: "UP" }, geometry: { type: "Polygon" as const, coordinates: [[[77.0, 24.0], [84.0, 24.0], [84.5, 27.0], [83.5, 28.5], [80.0, 29.5], [78.0, 29.0], [77.0, 27.0], [77.0, 24.0]]] } },
    { type: "Feature" as const, properties: { name: "Bihar", code: "BR" }, geometry: { type: "Polygon" as const, coordinates: [[[84.0, 24.0], [88.0, 24.5], [88.0, 27.0], [86.5, 27.5], [84.0, 27.0], [84.0, 24.0]]] } },
    { type: "Feature" as const, properties: { name: "West Bengal", code: "WB" }, geometry: { type: "Polygon" as const, coordinates: [[[86.5, 21.5], [88.5, 21.5], [89.0, 24.5], [88.5, 27.0], [87.0, 27.5], [86.5, 25.0], [86.5, 21.5]]] } },
    { type: "Feature" as const, properties: { name: "Sikkim", code: "SK" }, geometry: { type: "Polygon" as const, coordinates: [[[88.0, 27.0], [88.9, 27.0], [89.0, 28.0], [88.2, 28.0], [88.0, 27.5], [88.0, 27.0]]] } },
    { type: "Feature" as const, properties: { name: "Assam", code: "AS" }, geometry: { type: "Polygon" as const, coordinates: [[[90.0, 25.5], [96.0, 27.0], [96.0, 28.0], [94.0, 28.0], [92.0, 27.0], [90.0, 26.5], [90.0, 25.5]]] } },
    { type: "Feature" as const, properties: { name: "Meghalaya", code: "ML" }, geometry: { type: "Polygon" as const, coordinates: [[[90.0, 25.0], [92.5, 25.0], [92.5, 26.0], [91.0, 26.0], [90.0, 25.5], [90.0, 25.0]]] } },
    { type: "Feature" as const, properties: { name: "Arunachal Pradesh", code: "AR" }, geometry: { type: "Polygon" as const, coordinates: [[[92.0, 27.0], [97.0, 28.0], [97.5, 29.0], [95.0, 29.5], [92.5, 28.0], [92.0, 27.0]]] } },
    { type: "Feature" as const, properties: { name: "Nagaland", code: "NL" }, geometry: { type: "Polygon" as const, coordinates: [[[93.5, 25.5], [95.5, 26.0], [95.5, 27.0], [94.0, 27.0], [93.5, 26.0], [93.5, 25.5]]] } },
    { type: "Feature" as const, properties: { name: "Manipur", code: "MN" }, geometry: { type: "Polygon" as const, coordinates: [[[93.0, 24.0], [94.5, 24.0], [94.5, 25.5], [94.0, 25.5], [93.0, 25.0], [93.0, 24.0]]] } },
    { type: "Feature" as const, properties: { name: "Mizoram", code: "MZ" }, geometry: { type: "Polygon" as const, coordinates: [[[92.5, 22.0], [93.5, 22.5], [93.5, 24.0], [92.5, 24.5], [92.0, 23.5], [92.5, 22.0]]] } },
    { type: "Feature" as const, properties: { name: "Tripura", code: "TR" }, geometry: { type: "Polygon" as const, coordinates: [[[91.0, 23.0], [92.0, 23.0], [92.5, 24.5], [91.5, 24.5], [91.0, 24.0], [91.0, 23.0]]] } },
    { type: "Feature" as const, properties: { name: "Jharkhand", code: "JH" }, geometry: { type: "Polygon" as const, coordinates: [[[84.0, 22.0], [87.5, 22.5], [87.5, 24.5], [86.0, 25.0], [84.0, 24.5], [84.0, 22.0]]] } },
    { type: "Feature" as const, properties: { name: "Odisha", code: "OD" }, geometry: { type: "Polygon" as const, coordinates: [[[82.0, 18.5], [87.5, 19.5], [87.5, 22.5], [84.0, 22.5], [82.0, 21.0], [82.0, 18.5]]] } },
    { type: "Feature" as const, properties: { name: "Chhattisgarh", code: "CG" }, geometry: { type: "Polygon" as const, coordinates: [[[80.5, 18.5], [84.0, 19.0], [84.0, 23.0], [82.5, 24.0], [80.5, 23.0], [80.5, 18.5]]] } },
    { type: "Feature" as const, properties: { name: "Madhya Pradesh", code: "MP" }, geometry: { type: "Polygon" as const, coordinates: [[[74.0, 22.0], [82.5, 22.0], [82.5, 26.5], [78.0, 26.5], [74.5, 25.0], [74.0, 22.0]]] } },
    { type: "Feature" as const, properties: { name: "Gujarat", code: "GJ" }, geometry: { type: "Polygon" as const, coordinates: [[[68.5, 20.5], [74.0, 20.5], [74.5, 24.5], [72.5, 24.5], [70.0, 23.5], [68.5, 22.5], [68.5, 20.5]]] } },
    { type: "Feature" as const, properties: { name: "Maharashtra", code: "MH" }, geometry: { type: "Polygon" as const, coordinates: [[[72.5, 16.0], [80.5, 16.5], [80.5, 21.5], [74.0, 22.0], [72.5, 20.0], [72.5, 16.0]]] } },
    { type: "Feature" as const, properties: { name: "Goa", code: "GA" }, geometry: { type: "Polygon" as const, coordinates: [[[73.5, 14.8], [74.3, 14.8], [74.5, 15.7], [73.8, 15.8], [73.5, 15.2], [73.5, 14.8]]] } },
    { type: "Feature" as const, properties: { name: "Karnataka", code: "KA" }, geometry: { type: "Polygon" as const, coordinates: [[[74.0, 12.0], [78.5, 12.0], [78.5, 18.0], [77.0, 18.0], [74.0, 16.0], [74.0, 12.0]]] } },
    { type: "Feature" as const, properties: { name: "Andhra Pradesh", code: "AP" }, geometry: { type: "Polygon" as const, coordinates: [[[77.0, 13.5], [84.5, 14.5], [84.5, 19.0], [80.0, 19.5], [78.5, 17.0], [77.0, 15.0], [77.0, 13.5]]] } },
    { type: "Feature" as const, properties: { name: "Telangana", code: "TS" }, geometry: { type: "Polygon" as const, coordinates: [[[77.5, 16.0], [81.0, 16.5], [81.0, 19.5], [78.5, 19.5], [77.5, 18.0], [77.5, 16.0]]] } },
    { type: "Feature" as const, properties: { name: "Tamil Nadu", code: "TN" }, geometry: { type: "Polygon" as const, coordinates: [[[76.5, 8.0], [80.5, 8.5], [80.5, 13.5], [78.0, 13.5], [77.0, 12.0], [76.5, 10.0], [76.5, 8.0]]] } },
    { type: "Feature" as const, properties: { name: "Kerala", code: "KL" }, geometry: { type: "Polygon" as const, coordinates: [[[75.0, 8.5], [77.5, 8.5], [77.5, 12.5], [76.0, 12.5], [75.0, 11.0], [75.0, 8.5]]] } }
  ]
}

// State data for right panel
interface StateData {
  name: string
  code: string
  capital: string
  population: string
  area: string
  coordinates: { lat: number; lng: number }
}

const stateDataMap: Record<string, StateData> = {
  "JK": { name: "Jammu & Kashmir", code: "JK", capital: "Srinagar (Summer), Jammu (Winter)", population: "12.5M", area: "222,236 km²", coordinates: { lat: 33.7782, lng: 76.5762 } },
  "HP": { name: "Himachal Pradesh", code: "HP", capital: "Shimla", population: "6.9M", area: "55,673 km²", coordinates: { lat: 31.1048, lng: 77.1734 } },
  "PB": { name: "Punjab", code: "PB", capital: "Chandigarh", population: "27.7M", area: "50,362 km²", coordinates: { lat: 31.1471, lng: 75.3412 } },
  "UK": { name: "Uttarakhand", code: "UK", capital: "Dehradun", population: "10.1M", area: "53,483 km²", coordinates: { lat: 30.0668, lng: 79.0193 } },
  "HR": { name: "Haryana", code: "HR", capital: "Chandigarh", population: "25.4M", area: "44,212 km²", coordinates: { lat: 29.0588, lng: 76.0856 } },
  "DL": { name: "Delhi", code: "DL", capital: "New Delhi", population: "16.8M", area: "1,484 km²", coordinates: { lat: 28.7041, lng: 77.1025 } },
  "RJ": { name: "Rajasthan", code: "RJ", capital: "Jaipur", population: "68.5M", area: "342,239 km²", coordinates: { lat: 27.0238, lng: 74.2179 } },
  "UP": { name: "Uttar Pradesh", code: "UP", capital: "Lucknow", population: "199.8M", area: "240,928 km²", coordinates: { lat: 26.8467, lng: 80.9462 } },
  "BR": { name: "Bihar", code: "BR", capital: "Patna", population: "104.1M", area: "94,163 km²", coordinates: { lat: 25.0961, lng: 85.3131 } },
  "WB": { name: "West Bengal", code: "WB", capital: "Kolkata", population: "91.3M", area: "88,752 km²", coordinates: { lat: 22.9868, lng: 87.8550 } },
  "SK": { name: "Sikkim", code: "SK", capital: "Gangtok", population: "0.6M", area: "7,096 km²", coordinates: { lat: 27.5330, lng: 88.5122 } },
  "AS": { name: "Assam", code: "AS", capital: "Dispur", population: "31.2M", area: "78,438 km²", coordinates: { lat: 26.2006, lng: 92.9376 } },
  "ML": { name: "Meghalaya", code: "ML", capital: "Shillong", population: "2.9M", area: "22,429 km²", coordinates: { lat: 25.4670, lng: 91.3662 } },
  "AR": { name: "Arunachal Pradesh", code: "AR", capital: "Itanagar", population: "1.4M", area: "83,743 km²", coordinates: { lat: 28.2180, lng: 94.7278 } },
  "NL": { name: "Nagaland", code: "NL", capital: "Kohima", population: "2.0M", area: "16,579 km²", coordinates: { lat: 26.1584, lng: 94.5624 } },
  "MN": { name: "Manipur", code: "MN", capital: "Imphal", population: "2.9M", area: "22,327 km²", coordinates: { lat: 24.6637, lng: 93.9063 } },
  "MZ": { name: "Mizoram", code: "MZ", capital: "Aizawl", population: "1.1M", area: "21,081 km²", coordinates: { lat: 23.1645, lng: 92.9376 } },
  "TR": { name: "Tripura", code: "TR", capital: "Agartala", population: "3.7M", area: "10,486 km²", coordinates: { lat: 23.9408, lng: 91.9882 } },
  "JH": { name: "Jharkhand", code: "JH", capital: "Ranchi", population: "32.9M", area: "79,714 km²", coordinates: { lat: 23.6102, lng: 85.2799 } },
  "OD": { name: "Odisha", code: "OD", capital: "Bhubaneswar", population: "41.9M", area: "155,707 km²", coordinates: { lat: 20.9517, lng: 85.0985 } },
  "CG": { name: "Chhattisgarh", code: "CG", capital: "Raipur", population: "25.5M", area: "135,191 km²", coordinates: { lat: 21.2787, lng: 81.8661 } },
  "MP": { name: "Madhya Pradesh", code: "MP", capital: "Bhopal", population: "72.6M", area: "308,245 km²", coordinates: { lat: 22.9734, lng: 78.6569 } },
  "GJ": { name: "Gujarat", code: "GJ", capital: "Gandhinagar", population: "60.4M", area: "196,024 km²", coordinates: { lat: 22.2587, lng: 71.1924 } },
  "MH": { name: "Maharashtra", code: "MH", capital: "Mumbai", population: "112.4M", area: "307,713 km²", coordinates: { lat: 19.7515, lng: 75.7139 } },
  "GA": { name: "Goa", code: "GA", capital: "Panaji", population: "1.5M", area: "3,702 km²", coordinates: { lat: 15.2993, lng: 74.1240 } },
  "KA": { name: "Karnataka", code: "KA", capital: "Bengaluru", population: "61.1M", area: "191,791 km²", coordinates: { lat: 15.3173, lng: 75.7139 } },
  "AP": { name: "Andhra Pradesh", code: "AP", capital: "Amaravati", population: "49.5M", area: "162,968 km²", coordinates: { lat: 15.9129, lng: 79.7400 } },
  "TS": { name: "Telangana", code: "TS", capital: "Hyderabad", population: "35.0M", area: "112,077 km²", coordinates: { lat: 18.1124, lng: 79.0193 } },
  "TN": { name: "Tamil Nadu", code: "TN", capital: "Chennai", population: "72.1M", area: "130,058 km²", coordinates: { lat: 11.1271, lng: 78.6569 } },
  "KL": { name: "Kerala", code: "KL", capital: "Thiruvananthapuram", population: "33.4M", area: "38,863 km²", coordinates: { lat: 10.8505, lng: 76.2711 } }
}

// View configurations
const viewConfigs: Record<ViewMode, { center: [number, number]; zoom: number; label: string }> = {
  "india": { center: [20.5937, 78.9629], zoom: 5, label: "India View" },
  "south-asia": { center: [23.0, 80.0], zoom: 4, label: "South Asia" },
  "world": { center: [20.0, 0.0], zoom: 2, label: "World View" }
}

// Layer icon configurations with SVG paths
const layerIcons: Record<string, { svg: string; color: string; bgColor: string }> = {
  "conflict-zones": { svg: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>`, color: "#ef4444", bgColor: "rgba(239,68,68,0.3)" },
  "terrorism": { svg: `<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>`, color: "#dc2626", bgColor: "rgba(220,38,38,0.3)" },
  "cyber-threats": { svg: `<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`, color: "#a855f7", bgColor: "rgba(168,85,247,0.3)" },
  "critical-alerts": { svg: `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`, color: "#f97316", bgColor: "rgba(249,115,22,0.3)" },
  "military-threats": { svg: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`, color: "#ef4444", bgColor: "rgba(239,68,68,0.3)" },
  "military-bases": { svg: `<path d="M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/>`, color: "#22c55e", bgColor: "rgba(34,197,94,0.3)" },
  "nuclear-bases": { svg: `<circle cx="12" cy="12" r="10"/><path d="M12 2v10M12 12l7 7M12 12l-7 7"/>`, color: "#eab308", bgColor: "rgba(234,179,8,0.3)" },
  "ai-detected": { svg: `<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M7 15h.01M12 15h.01M17 15h.01"/>`, color: "#06b6d4", bgColor: "rgba(6,182,212,0.3)" },
  "earthquake": { svg: `<path d="M2 12h2l3-9 3 18 3-9 3 9 2-9h2"/>`, color: "#f59e0b", bgColor: "rgba(245,158,11,0.3)" },
  "fire": { svg: `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`, color: "#ef4444", bgColor: "rgba(239,68,68,0.3)" },
  "hurricane": { svg: `<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>`, color: "#3b82f6", bgColor: "rgba(59,130,246,0.3)" },
  "flood": { svg: `<path d="M2 14s1.5-2 3.5-2 2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2 2.5-2 3.5-2"/><path d="M2 18s1.5-2 3.5-2 2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2 2.5-2 3.5-2"/>`, color: "#0ea5e9", bgColor: "rgba(14,165,233,0.3)" },
  "storm": { svg: `<path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><polyline points="13 11 9 17 15 17 11 23"/>`, color: "#6366f1", bgColor: "rgba(99,102,241,0.3)" },
  "volcano": { svg: `<path d="M12 2L8 10h8L12 2z"/><path d="M4 22h16l-4-12H8L4 22z"/>`, color: "#dc2626", bgColor: "rgba(220,38,38,0.3)" },
  "webcams": { svg: `<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>`, color: "#22d3ee", bgColor: "rgba(34,211,238,0.3)" },
  "satellites": { svg: `<path d="M13 7L9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4-6 6"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/>`, color: "#a78bfa", bgColor: "rgba(167,139,250,0.3)" }
}

// Sample layer data
const sampleLayerData: Record<string, MapLayerItem[]> = {
  "conflict-zones": [
    { id: "cz1", type: "conflict-zones", title: "Active Conflict Zone", description: "Ongoing military operations reported", location: "Ladakh, India", coordinates: { lat: 34.1526, lng: 77.5771 }, risk: "high" },
    { id: "cz2", type: "conflict-zones", title: "Border Tension", description: "Increased military activity", location: "Arunachal Pradesh", coordinates: { lat: 28.2180, lng: 94.7278 }, risk: "medium" },
  ],
  "terrorism": [
    { id: "t1", type: "terrorism", title: "Terror Alert", description: "Intelligence warning issued", location: "Jammu & Kashmir", coordinates: { lat: 33.7782, lng: 76.5762 }, risk: "high" },
  ],
  "cyber-threats": [
    { id: "cy1", type: "cyber-threats", title: "Cyber Attack Detected", description: "Critical infrastructure targeted", location: "Mumbai, India", coordinates: { lat: 19.0760, lng: 72.8777 }, risk: "high" },
    { id: "cy2", type: "cyber-threats", title: "Network Intrusion", description: "Government servers compromised", location: "New Delhi", coordinates: { lat: 28.6139, lng: 77.2090 }, risk: "medium" },
  ],
  "critical-alerts": [
    { id: "ca1", type: "critical-alerts", title: "Emergency Alert", description: "Mass evacuation ordered", location: "Chennai", coordinates: { lat: 13.0827, lng: 80.2707 }, risk: "high" },
  ],
  "military-threats": [
    { id: "mt1", type: "military-threats", title: "Missile Test Detected", description: "Ballistic missile launch detected", location: "Bay of Bengal", coordinates: { lat: 15.0, lng: 85.0 }, risk: "high" },
  ],
  "military-bases": [
    { id: "mb1", type: "military-bases", title: "INS Kadamba", description: "Naval base operational", location: "Karwar, Karnataka", coordinates: { lat: 14.8044, lng: 74.1240 }, risk: "low" },
    { id: "mb2", type: "military-bases", title: "Hindon Air Force Station", description: "Air Force base", location: "Ghaziabad, UP", coordinates: { lat: 28.7044, lng: 77.3625 }, risk: "low" },
  ],
  "nuclear-bases": [
    { id: "nb1", type: "nuclear-bases", title: "Bhabha Atomic Research Centre", description: "Nuclear research facility", location: "Mumbai", coordinates: { lat: 19.0131, lng: 72.9261 }, risk: "low" },
  ],
  "ai-detected": [
    { id: "ai1", type: "ai-detected", title: "Anomaly Detected", description: "AI flagged unusual pattern", location: "Hyderabad", coordinates: { lat: 17.3850, lng: 78.4867 }, risk: "medium" },
  ],
  "earthquake": [
    { id: "eq1", type: "earthquake", title: "Seismic Activity", description: "4.2 magnitude detected", location: "Uttarakhand", coordinates: { lat: 30.0668, lng: 79.0193 }, risk: "medium" },
  ],
  "fire": [
    { id: "f1", type: "fire", title: "Forest Fire", description: "Active wildfire spreading", location: "Madhya Pradesh", coordinates: { lat: 22.9734, lng: 78.6569 }, risk: "high" },
  ],
  "hurricane": [
    { id: "h1", type: "hurricane", title: "Cyclone Warning", description: "Category 3 cyclone approaching", location: "Odisha Coast", coordinates: { lat: 19.8135, lng: 85.8312 }, risk: "high" },
  ],
  "flood": [
    { id: "fl1", type: "flood", title: "Flash Flood", description: "Heavy rainfall causing floods", location: "Kerala", coordinates: { lat: 10.8505, lng: 76.2711 }, risk: "high" },
  ],
  "storm": [
    { id: "s1", type: "storm", title: "Severe Thunderstorm", description: "Lightning and hail expected", location: "West Bengal", coordinates: { lat: 22.9868, lng: 87.8550 }, risk: "medium" },
  ],
  "volcano": [
    { id: "v1", type: "volcano", title: "Volcanic Activity", description: "Increased seismic activity", location: "Barren Island, Andaman", coordinates: { lat: 12.2780, lng: 93.8582 }, risk: "medium" },
  ],
  "webcams": [
    { id: "wc1", type: "webcams", title: "Delhi Live Cam", description: "24/7 city surveillance", location: "New Delhi", coordinates: { lat: 28.6139, lng: 77.2090 }, url: "https://www.youtube.com/embed/uPWLAFMpqWg" },
  ],
  "satellites": [
    { id: "sat1", type: "satellites", title: "ISS Pass", description: "International Space Station overhead", location: "Above India", coordinates: { lat: 22.0, lng: 78.0 }, status: "Tracking" },
  ]
}

interface MapPanelProps {
  events: MapEvent[]
  selectedNews: NewsItem | null
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
  isLoading: boolean
  activeLayers: ActiveLayers
  onStateSelect?: (state: StateData | null) => void
}

export function MapPanel({ events, selectedNews, viewMode, onViewModeChange, isLoading, activeLayers, onStateSelect }: MapPanelProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const layerMarkersRef = useRef<L.Marker[]>([])
  const tileLayerRef = useRef<L.TileLayer | null>(null)
  const userLocationMarkerRef = useRef<L.Marker | null>(null)
  const statesLayerRef = useRef<L.GeoJSON | null>(null)
  const [isMapReady, setIsMapReady] = useState(false)
  const [L, setL] = useState<typeof import("leaflet") | null>(null)
  const [selectedWebcam, setSelectedWebcam] = useState<MapLayerItem | null>(null)
  const mapStyle: MapStyle = "dark"
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isLocating, setIsLocating] = useState(false)
  const [hoveredState, setHoveredState] = useState<string | null>(null)
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [showStateBoundaries, setShowStateBoundaries] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const mapPanelRef = useRef<HTMLDivElement>(null)
  
  // Fullscreen toggle function
  const toggleFullscreen = useCallback(() => {
    if (!mapPanelRef.current) return
    
    if (!document.fullscreenElement) {
      mapPanelRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true)
      }).catch((err) => {
        console.error("Error attempting to enable fullscreen:", err)
      })
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false)
      }).catch((err) => {
        console.error("Error attempting to exit fullscreen:", err)
      })
    }
  }, [])
  
  // Listen for fullscreen changes (e.g., pressing Escape)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])
  
  // Compute active layer items
  const activeLayerItems = useMemo(() => {
    const items: MapLayerItem[] = []
    activeLayers.security.forEach(layer => {
      if (sampleLayerData[layer]) items.push(...sampleLayerData[layer])
    })
    activeLayers.military.forEach(layer => {
      if (sampleLayerData[layer]) items.push(...sampleLayerData[layer])
    })
    activeLayers.environment.forEach(layer => {
      if (sampleLayerData[layer]) items.push(...sampleLayerData[layer])
    })
    activeLayers.monitoring.forEach(layer => {
      if (sampleLayerData[layer]) items.push(...sampleLayerData[layer])
    })
    return items
  }, [activeLayers])
  
  // Dynamically import Leaflet on client-side
  useEffect(() => {
    const loadLeaflet = async () => {
      const leaflet = await import("leaflet")
      await import("leaflet/dist/leaflet.css")
      setL(leaflet.default)
    }
    loadLeaflet()
  }, [])
  
  // Initialize map
  useEffect(() => {
    if (!L || !mapContainerRef.current || mapRef.current) return
    
    const config = viewConfigs[viewMode]
    
    // Define world bounds to prevent panning outside the map
    const worldBounds = L.latLngBounds(
      L.latLng(-85, -180), // Southwest corner
      L.latLng(85, 180)     // Northeast corner
    )
    
    const map = L.map(mapContainerRef.current, {
      center: config.center,
      zoom: config.zoom,
      zoomControl: false,
      attributionControl: true,
      minZoom: 3,
      maxBounds: worldBounds,
      maxBoundsViscosity: 1.0
    })
    
    // Add initial tile layer
    const tileConfig = mapTileLayers[mapStyle]
    const tileLayer = L.tileLayer(tileConfig.url, {
      attribution: tileConfig.attribution,
      maxZoom: 19
    }).addTo(map)
    
    tileLayerRef.current = tileLayer
    mapRef.current = map
    setIsMapReady(true)
    
    return () => {
      map.remove()
      mapRef.current = null
      setIsMapReady(false)
    }
  }, [L])
  
  // Add state boundaries layer
  useEffect(() => {
    if (!L || !mapRef.current || !isMapReady) return
    
    // Remove existing states layer
    if (statesLayerRef.current) {
      statesLayerRef.current.remove()
      statesLayerRef.current = null
    }
    
    // Only add if boundaries are enabled
    if (!showStateBoundaries) return
    
    // Add states GeoJSON layer
    const statesLayer = L.geoJSON(indiaStatesGeoJSON as GeoJSON.FeatureCollection, {
      style: (feature) => {
        const isHovered = feature?.properties?.code === hoveredState
        const isSelected = feature?.properties?.code === selectedState
        return {
          fillColor: isSelected ? "#3b82f6" : isHovered ? "#6366f1" : "rgba(59, 130, 246, 0.05)",
          fillOpacity: isSelected ? 0.4 : isHovered ? 0.3 : 0.1,
          color: isSelected ? "#60a5fa" : isHovered ? "#818cf8" : "#f97316",
          weight: isSelected ? 3 : isHovered ? 2.5 : 1.5,
          opacity: isSelected ? 1 : isHovered ? 0.9 : 0.7,
          dashArray: isSelected || isHovered ? "" : "3, 3"
        }
      },
      onEachFeature: (feature, layer) => {
        layer.on({
          mouseover: () => {
            setHoveredState(feature.properties?.code || null)
          },
          mouseout: () => {
            setHoveredState(null)
          },
          click: () => {
            const stateCode = feature.properties?.code
            if (stateCode && stateDataMap[stateCode]) {
              setSelectedState(stateCode)
              onStateSelect?.(stateDataMap[stateCode])
              // Fly to state
              const bounds = (layer as L.Polygon).getBounds()
              mapRef.current?.flyToBounds(bounds, { padding: [50, 50], duration: 1 })
            }
          }
        })
        
        // Add tooltip
        if (feature.properties?.name) {
          layer.bindTooltip(feature.properties.name, {
            permanent: false,
            direction: "center",
            className: "state-tooltip"
          })
        }
      }
    }).addTo(mapRef.current)
    
    statesLayerRef.current = statesLayer
    
    return () => {
      if (statesLayerRef.current) {
        statesLayerRef.current.remove()
      }
    }
  }, [L, isMapReady, hoveredState, selectedState, onStateSelect, showStateBoundaries])
  
  // Update view when viewMode changes
  useEffect(() => {
    if (!mapRef.current || !isMapReady) return
    
    const config = viewConfigs[viewMode]
    mapRef.current.setView(config.center, config.zoom, { animate: true })
  }, [viewMode, isMapReady])
  
  // Add markers for events
  useEffect(() => {
    if (!L || !mapRef.current || !isMapReady) return
    
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current = []
    
    events.forEach(event => {
      const riskColors = { low: "#10b981", medium: "#f59e0b", high: "#ef4444" }
      const color = riskColors[event.risk]
      
      const icon = L.divIcon({
        className: "custom-marker",
        html: `
          <div style="
            width: 16px;
            height: 16px;
            background: ${color};
            border: 2px solid rgba(255,255,255,0.8);
            border-radius: 50%;
            box-shadow: 0 0 10px ${color}, 0 0 20px ${color}40;
            animation: pulse 2s infinite;
          "></div>
        `,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      })
      
      const marker = L.marker([event.coordinates.lat, event.coordinates.lng], { icon })
        .addTo(mapRef.current!)
      
      const popupContent = `
        <div style="background: #0d1117; color: #e6edf3; padding: 12px; border-radius: 8px; min-width: 200px; font-family: system-ui, sans-serif;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; background: ${color}30; color: ${color}; text-transform: uppercase;">${event.risk} Risk</span>
            <span style="font-size: 10px; color: #8b949e; text-transform: uppercase;">${event.category}</span>
          </div>
          <h3 style="font-size: 14px; font-weight: 600; margin: 0 0 6px 0; color: #e6edf3;">${event.title}</h3>
          <p style="font-size: 12px; color: #8b949e; margin: 0 0 8px 0; line-height: 1.4;">${event.description}</p>
          <div style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #8b949e;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            ${event.location}
          </div>
        </div>
      `
      
      marker.bindPopup(popupContent, { className: "dark-popup", closeButton: true, maxWidth: 300 })
      markersRef.current.push(marker)
    })
  }, [events, isMapReady, L])

  // Add markers for active layers
  useEffect(() => {
    if (!L || !mapRef.current || !isMapReady) return
    
    layerMarkersRef.current.forEach(marker => marker.remove())
    layerMarkersRef.current = []
    
    activeLayerItems.forEach(item => {
      const iconConfig = layerIcons[item.type] || { svg: '', color: '#888', bgColor: 'rgba(136,136,136,0.3)' }
      
      const icon = L.divIcon({
        className: "layer-marker",
        html: `
          <div style="width: 32px; height: 32px; background: ${iconConfig.bgColor}; border: 2px solid ${iconConfig.color}; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px ${iconConfig.color}80; cursor: pointer;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${iconConfig.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconConfig.svg}</svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      })
      
      const marker = L.marker([item.coordinates.lat, item.coordinates.lng], { icon })
        .addTo(mapRef.current!)
      
      if (item.type === "webcams") {
        marker.on('click', () => setSelectedWebcam(item))
      }
      
      const riskColor = item.risk ? { low: "#10b981", medium: "#f59e0b", high: "#ef4444" }[item.risk] : iconConfig.color
      
      const popupContent = `
        <div style="background: #0d1117; color: #e6edf3; padding: 12px; border-radius: 8px; min-width: 220px; font-family: system-ui, sans-serif;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <div style="width: 24px; height: 24px; background: ${iconConfig.bgColor}; border: 1px solid ${iconConfig.color}; border-radius: 4px; display: flex; align-items: center; justify-content: center;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconConfig.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconConfig.svg}</svg>
            </div>
            <span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; background: ${riskColor}30; color: ${riskColor}; text-transform: uppercase;">${item.type.replace(/-/g, ' ')}</span>
          </div>
          <h3 style="font-size: 14px; font-weight: 600; margin: 0 0 6px 0; color: #e6edf3;">${item.title}</h3>
          <p style="font-size: 12px; color: #8b949e; margin: 0 0 8px 0; line-height: 1.4;">${item.description}</p>
          <div style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #8b949e;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            ${item.location}
          </div>
          ${item.status ? `<div style="margin-top: 6px; font-size: 10px; color: ${iconConfig.color};">Status: ${item.status}</div>` : ''}
        </div>
      `
      
      marker.bindPopup(popupContent, { className: "dark-popup", closeButton: true, maxWidth: 300 })
      layerMarkersRef.current.push(marker)
    })
  }, [activeLayerItems, isMapReady, L])
  
  // Add user location marker
  useEffect(() => {
    if (!L || !mapRef.current || !isMapReady || !userLocation) return
    
    if (userLocationMarkerRef.current) {
      userLocationMarkerRef.current.remove()
    }
    
    const icon = L.divIcon({
      className: "user-location-marker",
      html: `
        <div style="position: relative;">
          <div style="width: 20px; height: 20px; background: #3b82f6; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 15px #3b82f6, 0 2px 8px rgba(0,0,0,0.3);"></div>
          <div style="position: absolute; top: -5px; left: -5px; width: 30px; height: 30px; background: rgba(59, 130, 246, 0.3); border-radius: 50%; animation: locationPulse 2s infinite;"></div>
        </div>
        <style>
          @keyframes locationPulse {
            0% { transform: scale(1); opacity: 1; }
            100% { transform: scale(2); opacity: 0; }
          }
        </style>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    })
    
    const marker = L.marker([userLocation.lat, userLocation.lng], { icon })
      .addTo(mapRef.current)
      .bindPopup(`
        <div style="background: #0d1117; color: #e6edf3; padding: 12px; border-radius: 8px; font-family: system-ui, sans-serif;">
          <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
            <div style="width: 8px; height: 8px; background: #3b82f6; border-radius: 50%; animation: pulse 2s infinite;"></div>
            <span style="font-size: 12px; font-weight: 600;">Your Location</span>
          </div>
          <p style="font-size: 11px; color: #8b949e; margin: 0;">${userLocation.lat.toFixed(4)}°N, ${userLocation.lng.toFixed(4)}°E</p>
        </div>
      `, { className: "dark-popup" })
    
    userLocationMarkerRef.current = marker
    
    return () => {
      if (userLocationMarkerRef.current) {
        userLocationMarkerRef.current.remove()
      }
    }
  }, [userLocation, L, isMapReady])
  
  // Fly to selected news location
  useEffect(() => {
    if (!mapRef.current || !selectedNews || !isMapReady) return
    
    mapRef.current.flyTo([selectedNews.coordinates.lat, selectedNews.coordinates.lng], 8, { duration: 1.5 })
  }, [selectedNews, isMapReady])
  
  const handleZoomIn = () => mapRef.current?.zoomIn()
  const handleZoomOut = () => mapRef.current?.zoomOut()
  
  const handleResetView = () => {
    const config = viewConfigs[viewMode]
    mapRef.current?.setView(config.center, config.zoom, { animate: true })
    setSelectedState(null)
    onStateSelect?.(null)
  }
  
  const handleMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser")
      return
    }
    
    setIsLocating(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation({ lat: latitude, lng: longitude })
        mapRef.current?.flyTo([latitude, longitude], 12, { duration: 1.5 })
        setIsLocating(false)
        // Clear selected state when going to my location
        setSelectedState(null)
        onStateSelect?.(null)
      },
      (error) => {
        console.error("Error getting location:", error)
        setIsLocating(false)
        alert("Unable to get your location. Please check your permissions.")
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    )
  }, [onStateSelect])
  
  const totalLayerItems = activeLayerItems.length
  
  return (
    <div ref={mapPanelRef} className="h-full flex flex-col bg-background relative">
      {/* Webcam Modal */}
      {selectedWebcam && (
        <div className="absolute inset-0 z-[2000] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-lg max-w-3xl w-full">
            <div className="flex items-center justify-between p-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-medium text-foreground">{selectedWebcam.title}</span>
                <span className="text-xs text-muted-foreground">- {selectedWebcam.location}</span>
              </div>
              <button 
                onClick={() => setSelectedWebcam(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src={selectedWebcam.url}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Map Controls - Left Side */}
      <div className="absolute top-3 left-3 z-[1000] flex flex-col gap-2">
        {/* View Mode Selector */}
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg p-1 flex flex-col gap-0.5">
          {(Object.keys(viewConfigs) as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => onViewModeChange(mode)}
              className={cn(
                "px-3 py-1.5 text-xs rounded transition-colors flex items-center gap-2",
                viewMode === mode
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {mode === "india" && <Map className="h-3.5 w-3.5" />}
              {mode === "south-asia" && <Layers className="h-3.5 w-3.5" />}
              {mode === "world" && <Globe className="h-3.5 w-3.5" />}
              {viewConfigs[mode].label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Zoom & Location Controls - Right Side */}
      <div className="absolute top-3 right-3 z-[1000] flex flex-col gap-1">
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
          <button
            onClick={handleZoomIn}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <div className="h-px bg-border" />
          <button
            onClick={handleZoomOut}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <div className="h-px bg-border" />
          <button
            onClick={handleResetView}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            title="Reset View"
          >
            <Crosshair className="h-4 w-4" />
          </button>
          <div className="h-px bg-border" />
          <button
            onClick={handleMyLocation}
            disabled={isLocating}
            className={cn(
              "p-2 transition-colors",
              isLocating 
                ? "text-primary animate-pulse" 
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
            title="My Location"
          >
            <Navigation className={cn("h-4 w-4", isLocating && "animate-spin")} />
          </button>
        </div>
        
        {/* State Boundaries Toggle */}
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setShowStateBoundaries(!showStateBoundaries)}
            className={cn(
              "p-2 transition-colors",
              showStateBoundaries 
                ? "text-orange-500 bg-orange-500/10" 
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
            title={showStateBoundaries ? "Hide State Boundaries" : "Show State Boundaries"}
          >
            <MapPin className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {/* State Info Tooltip (when hovering) */}
      {hoveredState && stateDataMap[hoveredState] && !selectedState && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] bg-card/95 backdrop-blur-sm border border-border rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <span className="text-sm font-medium text-foreground">{stateDataMap[hoveredState].name}</span>
            <span className="text-xs text-muted-foreground">Click to view details</span>
          </div>
        </div>
      )}
      
      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000]">
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg p-2">
          <p className="text-[10px] text-muted-foreground mb-1.5 uppercase tracking-wider">Risk Level</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30" />
              <span className="text-[10px] text-muted-foreground">Low</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-lg shadow-amber-500/30" />
              <span className="text-[10px] text-muted-foreground">Medium</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-lg shadow-red-500/30" />
              <span className="text-[10px] text-muted-foreground">High</span>
            </div>
          </div>
          {totalLayerItems > 0 && (
            <div className="mt-2 pt-2 border-t border-border">
              <p className="text-[10px] text-primary">Layers: {totalLayerItems} markers active</p>
            </div>
          )}
          {userLocation && (
            <div className="mt-2 pt-2 border-t border-border flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-lg shadow-blue-500/30" />
              <span className="text-[10px] text-muted-foreground">Your Location</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Event Count & Fullscreen Button */}
      <div className="absolute bottom-3 right-3 z-[1000] flex items-center gap-2">
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-1.5 flex items-center gap-2">
          <span className="text-xs text-foreground font-medium">{events.length + totalLayerItems} Events</span>
        </div>
        <button
          onClick={toggleFullscreen}
          className="bg-card/90 backdrop-blur-sm border border-border rounded-lg p-1.5 hover:bg-secondary/50 transition-colors"
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4 text-primary" />
          ) : (
            <Maximize2 className="h-4 w-4 text-primary" />
          )}
        </button>
      </div>
      
      {/* Map Container */}
      <div ref={mapContainerRef} className="flex-1 w-full">
        {(isLoading || !L) && (
          <div className="absolute inset-0 flex items-center justify-center bg-background z-[999]">
            <div className="flex flex-col items-center gap-3">
              <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-muted-foreground">Loading map...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
