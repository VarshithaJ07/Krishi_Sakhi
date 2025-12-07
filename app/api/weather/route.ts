import { NextRequest, NextResponse } from "next/server"
import { getDistrictByName, defaultDistrict } from "@/lib/karnataka-districts"
import { fetchWeatherForLocation } from "@/lib/weather-utils"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const districtName = searchParams.get("district")

    let district = districtName
      ? getDistrictByName(districtName)
      : defaultDistrict

    if (!district) {
      district = defaultDistrict
    }

    const weatherData = await fetchWeatherForLocation(
      district.lat,
      district.lng,
      district.name
    )

    return NextResponse.json(weatherData, { status: 200 })
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    )
  }
}
