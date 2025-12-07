# 🌤️ Karnataka District Weather Feature - User Guide

## Overview
The Krishi Sakhi home page now displays live weather information for any Karnataka district of your choice.

## How to Use

### Step 1: Access the Home Page
Navigate to the home page (/) of the Krishi Sakhi application.

### Step 2: Select Your District
You'll see a dropdown menu labeled **"Select Karnataka District:"** with all 25 Karnataka districts listed.

```
┌─────────────────────────────────────────┐
│ Select Karnataka District:              │
│ ┌──────────────────────────────────────┐│
│ │ Bengaluru Urban (Central)      ▼    ││
│ └──────────────────────────────────────┘│
└─────────────────────────────────────────┘
```

### Step 3: View Weather Information
Once you select a district, the weather card below will automatically update with:

```
┌──────────────────────────────────┐
│ 🌤️ Bengaluru Urban              │
├──────────────────────────────────┤
│ Temperature: 28°C                │
│ Condition: Partly Cloudy         │
│                                  │
│ Humidity: 68%   Wind: 12 km/h   │
│ UV Index: 7     Rain: 60%        │
└──────────────────────────────────┘
```

## Available Districts

### North Karnataka (6 districts)
- Belagavi
- Ballari
- Bijapur
- Kalaburagi
- Raichur
- Vikarabad

### Central Karnataka (6 districts)
- **Bengaluru Urban** (default)
- Bengaluru Rural
- Chikballapur
- Kolar
- Tumkur
- Chikkamagaluru

### South Karnataka (5 districts)
- Mysuru
- Mandya
- Chamarajanagar
- Hassan
- Kodagu

### Coastal Karnataka (3 districts)
- Uttara Kannada
- Dakshina Kannada
- Udupi

### Northwest Karnataka (5 districts)
- Haveri
- Gadag
- Koppal
- Shivamogga
- Davanagere

## Weather Information Displayed

| Parameter | Unit | Description |
|-----------|------|-------------|
| Temperature | °C | Current air temperature |
| Condition | Text | Weather status (Sunny, Cloudy, Rainy, etc.) |
| Humidity | % | Air moisture content |
| Wind Speed | km/h | Wind velocity |
| UV Index | Scale 0-11+ | Solar radiation intensity |
| Rain Chance | % | Probability of precipitation |
| Feels Like | °C | Perceived temperature |
| Pressure | hPa | Atmospheric pressure |
| Visibility | km | Visibility distance |

## Features

✨ **Real-time Updates**
- Weather updates instantly when you change districts
- No page refresh needed

✨ **Intelligent Fallback**
- If API is unavailable, realistic mock data is shown
- App never crashes due to weather API failures

✨ **Responsive Design**
- Works on desktop, tablet, and mobile devices
- Touch-friendly dropdown on mobile

✨ **Visual Feedback**
- Loading indicator while fetching weather
- Error messages if something goes wrong
- Weather icons for quick visual reference

## Weather Icon Legend

| Icon | Meaning |
|------|---------|
| ☀️ | Sunny/Clear |
| 🌤️ | Partly Cloudy |
| ☁️ | Cloudy |
| 🌧️ | Rainy |
| ⛈️ | Thunderstorm |
| 💨 | Windy |

## Tips & Tricks

🌾 **For Farmers**: 
- Check weather before planning irrigation
- Monitor UV index for crop protection
- Watch rain chance for planting decisions
- Use wind speed for pesticide application

🌍 **Regional Selection**:
- Coastal districts: Higher humidity, moderate temperatures
- Northern districts: Drier climate, temperature extremes
- Southern districts: Moderate climate, Western Ghats influence

## Troubleshooting

### Weather Not Loading?
- Check your internet connection
- The app will show mock data as fallback
- Try selecting a different district

### Dropdown Not Responding?
- Make sure JavaScript is enabled
- Try refreshing the page
- Clear browser cache if persistent issues

### Inaccurate Data?
- The system uses mock data when API is unavailable
- Weather data is normally accurate with real API
- Enable OpenWeather API for real-time data

## Advanced: Enable Real Weather Data

To use actual weather data from OpenWeatherMap:

1. Get an API key from: https://openweathermap.org/api
2. Contact your system administrator to add it to `.env.local`:
   ```
   NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key_here
   ```
3. The app will automatically use real data

## Next Steps

- **Click the weather card** to see detailed weather dashboard
- **Use the weather data** to make informed farming decisions
- **Check regularly** for weather updates throughout the day

---

**Happy Farming! 🌾**

For more technical details, see `WEATHER_FEATURE.md`
