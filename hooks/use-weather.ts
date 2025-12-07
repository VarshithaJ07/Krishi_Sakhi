"use client"

import { useEffect, useState } from "react"
import type { WeatherData } from "@/lib/weather-utils"

export function useWeather(district?: string) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true)
        const url = new URL("/api/weather", window.location.origin)
        if (district) {
          url.searchParams.append("district", district)
        }

        const response = await fetch(url)
        if (!response.ok) {
          throw new Error("Failed to fetch weather")
        }

        const data = await response.json()
        setWeather(data)
        setError(null)
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error"
        setError(message)
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [district])

  return { weather, loading, error }
}
