// Weather utility functions
export interface WeatherData {
  location: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  uvIndex: number
  rainChance: number
  feelsLike: number
  pressure: number
  visibility: number
}

// Mock weather data generator for different Karnataka districts
// In production, this would call OpenWeather API or similar
export async function fetchWeatherForLocation(
  lat: number,
  lng: number,
  districtName: string
): Promise<WeatherData> {
  try {
    // Try to use OpenWeather API if available
    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY
    
    if (apiKey) {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric`
      )
      
      if (response.ok) {
        const data = await response.json()
        return {
          location: districtName,
          temperature: Math.round(data.main.temp),
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
          uvIndex: Math.floor(Math.random() * 11), // Placeholder
          rainChance: data.clouds.all,
          feelsLike: Math.round(data.main.feels_like),
          pressure: data.main.pressure,
          visibility: Math.round(data.visibility / 1000),
        }
      }
    }
    
    // Fallback to mock data based on district characteristics
    return generateMockWeatherData(districtName, lat, lng)
  } catch (error) {
    console.error("Error fetching weather:", error)
    return generateMockWeatherData(districtName, lat, lng)
  }
}

function generateMockWeatherData(
  districtName: string,
  lat: number,
  lng: number
): WeatherData {
  // Generate consistent mock data based on location
  const seed = Math.abs(Math.sin(lat * lng) * 10000)
  const temperature = Math.round(22 + seed % 12)
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Rainy", "Thunderstorm"]
  const condition = conditions[Math.floor(seed) % conditions.length]
  
  return {
    location: districtName,
    temperature,
    condition,
    humidity: Math.round(50 + (seed % 40)),
    windSpeed: Math.round(5 + (seed % 25)),
    uvIndex: Math.round(3 + (seed % 8)),
    rainChance: Math.round(20 + (seed % 70)),
    feelsLike: Math.round(temperature - 1),
    pressure: 1010 + Math.round((seed % 10) - 5),
    visibility: Math.round(8 + (seed % 4)),
  }
}

export function getWeatherIcon(condition: string): string {
  const lowerCondition = condition.toLowerCase()
  
  if (lowerCondition.includes("sunny") || lowerCondition.includes("clear")) {
    return "☀️"
  } else if (lowerCondition.includes("cloudy") || lowerCondition.includes("overcast")) {
    return "☁️"
  } else if (lowerCondition.includes("partly")) {
    return "🌤️"
  } else if (lowerCondition.includes("rain")) {
    return "🌧️"
  } else if (lowerCondition.includes("thunder") || lowerCondition.includes("storm")) {
    return "⛈️"
  } else if (lowerCondition.includes("wind")) {
    return "💨"
  }
  
  return "🌤️"
}
