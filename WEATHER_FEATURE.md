# Karnataka Weather Feature

## Overview
The home page now displays real-time weather information for a selected Karnataka district.

## Features

### 1. District Selection
- Dropdown menu on the home page to select any of the 25 Karnataka districts
- Default district: Bengaluru Urban
- Districts are organized by region (North, Central, South, Coastal, Northwest)

### 2. Weather Data
Displays the following weather information:
- Temperature (°C)
- Weather condition (Sunny, Cloudy, Rainy, etc.)
- Humidity (%)
- Wind speed (km/h)
- UV Index
- Rain chance (%)
- Feels like temperature
- Pressure
- Visibility

### 3. API Integration

#### Location: `/app/api/weather/route.ts`
- GET endpoint that fetches weather for a selected district
- Query parameter: `district` (optional) - defaults to Bengaluru Urban

#### Usage
```
GET /api/weather?district=Mysuru
```

## Configuration Files

### 1. `/lib/karnataka-districts.ts`
Contains:
- All 25 Karnataka districts with coordinates
- District information (name, latitude, longitude, region)
- Helper functions to fetch district data

Supported Districts:
- **North**: Belagavi, Ballari, Bijapur, Kalaburagi, Raichur, Vikarabad
- **Central**: Bengaluru Urban, Bengaluru Rural, Chikballapur, Kolar, Tumkur, Chikkamagaluru
- **South**: Mysuru, Mandya, Chamarajanagar, Hassan, Kodagu
- **Coastal**: Uttara Kannada, Dakshina Kannada, Udupi
- **Northwest**: Haveri, Gadag, Koppal, Shivamogga, Davanagere

### 2. `/lib/weather-utils.ts`
Provides:
- `fetchWeatherForLocation()` - Main function to fetch weather data
- `getWeatherIcon()` - Returns appropriate emoji based on weather condition
- Weather data type definitions

### 3. `/hooks/use-weather.ts`
Custom React hook for weather data:
- Manages loading and error states
- Automatically fetches weather when district changes
- Returns: `{ weather, loading, error }`

## Real Weather API Integration (Optional)

To use real weather data from OpenWeather API:

1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api)

2. Add to `.env.local`:
```
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

3. The system will automatically use the real API if the key is present, otherwise falls back to mock data.

## Frontend Components

### Weather Card (`/components/ui/weather-card.tsx`)
- Displays weather information in a card format
- Shows temperature, condition, and various weather metrics
- Clickable to navigate to full weather dashboard

### Home Page (`/app/page.tsx`)
- Now includes district selector dropdown
- Shows loading state while fetching weather
- Displays error messages if API fails
- Auto-refreshes weather on district change

## How to Use

1. **Select a District**: Use the dropdown menu on the home page
2. **View Weather**: The weather card below will update automatically
3. **Click for Details**: Click the weather card to see the full weather dashboard

## Example Districts

- **Bengaluru Urban**: Tech hub, moderate weather
- **Mysuru**: South Karnataka, pleasant climate
- **Kolar**: Eastern plateau
- **Hassan**: Western ghats region
- **Uttara Kannada**: Coastal region
- **Bijapur**: Northern dry region

## Technical Details

### API Response Format
```json
{
  "location": "Mysuru",
  "temperature": 28,
  "condition": "Partly Cloudy",
  "humidity": 65,
  "windSpeed": 12,
  "uvIndex": 6,
  "rainChance": 40,
  "feelsLike": 27,
  "pressure": 1013,
  "visibility": 10
}
```

### Error Handling
- If the API fails, the system gracefully falls back to mock data
- Loading state is displayed while fetching
- Error messages are shown to the user if applicable

## Future Enhancements

1. Add 7-day forecast
2. Seasonal recommendations based on weather
3. Crop-specific weather alerts
4. Historical weather trends
5. Integration with soil moisture sensors
