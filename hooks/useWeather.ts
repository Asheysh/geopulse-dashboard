"use client"

import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then(res => res.json())

export function useWeather() {
  const { data, error, isLoading } = useSWR("/api/weather", fetcher, {
    refreshInterval: 60000
  })

  return {
    weather: data?.data || [],
    isLoading,
    isError: error
  }
}