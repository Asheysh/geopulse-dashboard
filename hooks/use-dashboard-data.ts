"use client"

import useSWR from "swr"
import type { NewsItem, MapEvent, SummaryData, ViewMode } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then(res => res.json())

export function useNews() {
  const { data, error, isLoading, mutate } = useSWR<{
    success: boolean
    count: number
    data: NewsItem[]
  }>("/api/news", fetcher, {
    refreshInterval: 60000, // Refresh every minute
    revalidateOnFocus: true
  })
  
  return {
    news: data?.data || [],
    isLoading,
    isError: error,
    refresh: mutate
  }
}

export function useEvents(viewMode: ViewMode) {
  const { data, error, isLoading, mutate } = useSWR<{
    success: boolean
    region: string
    count: number
    data: MapEvent[]
  }>(`/api/events?region=${viewMode}`, fetcher, {
    refreshInterval: 60000,
    revalidateOnFocus: true
  })
  
  return {
    events: data?.data || [],
    isLoading,
    isError: error,
    refresh: mutate
  }
}

export function useSummary() {
  const { data, error, isLoading, mutate } = useSWR<{
    success: boolean
    data: SummaryData
  }>("/api/summary", fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true
  })
  
  return {
    summary: data?.data || null,
    isLoading,
    isError: error,
    refresh: mutate
  }
}
