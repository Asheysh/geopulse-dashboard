"use client"

import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then(res => res.json())

export function useMarket() {
  const { data, error, isLoading } = useSWR("/api/market", fetcher, {
    refreshInterval: 60000
  })

  return {
    market: data?.data || {},
    isLoading,
    isError: error
  }
}