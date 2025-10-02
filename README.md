# Weather App

A modern, responsive weather application built with Vite + React, featuring real-time weather data for Pakistani cities.

**Created by Umer Khan Id 402480**

## Features

- 🔍 **Smart Search** - Search with autocomplete suggestions for major Pakistani cities
- 📍 **Geolocation** - Auto-detect current location weather
- ⭐ **Favorites** - Save and manage favorite cities
- 📊 **Detailed Forecasts** - Current weather, 24-hour hourly, and 5-day daily forecasts
- 🌙 **Dark/Light Mode** - Toggle between themes with system preference detection
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✨ **Smooth Animations** - Beautiful Framer Motion animations throughout
- 🎨 **Dynamic Backgrounds** - Weather-based background gradients

## Weather Information

- Current temperature and "feels like"
- Weather conditions with icons
- Humidity and atmospheric pressure
- Wind speed and direction
- Visibility distance
- Sunrise and sunset times
- Interactive temperature charts

## Tech Stack

- **Frontend**: React 18 with JSX
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom shadcn/ui inspired components
- **Animations**: Framer Motion
- **Charts**: Recharts for temperature visualization
- **Icons**: Lucide React
- **API**: OpenWeatherMap API

## Setup Instructions

### 1. Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- OpenWeatherMap API key

### 2. Get API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key from your dashboard

### 3. Installation

```bash
# Clone or download the project
cd Weather-App

# Install dependencies
npm install

# Create environment file
copy env.example .env

# Edit .env file and add your API key
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
```

### 4. Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### 5. Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Input, etc.)
│   ├── SearchBar.jsx   # Search with suggestions
│   ├── WeatherCard.jsx # Main weather display
│   ├── HourlyForecast.jsx # 24-hour forecast
│   ├── DailyForecast.jsx  # 5-day forecast
│   ├── FavoriteCities.jsx # Favorites management
│   └── ThemeToggle.jsx    # Dark/light mode toggle
├── context/            # React Context providers
│   ├── ThemeContext.jsx    # Theme management
│   └── FavoritesContext.jsx # Favorites management
├── hooks/              # Custom React hooks
│   ├── useWeather.js   # Weather data management
│   └── useGeolocation.js # Location services
├── pages/              # Page components
│   └── WeatherPage.jsx # Main weather page
├── services/           # API services
│   └── weatherApi.js   # OpenWeatherMap API integration
├── styles/             # Global styles
│   └── globals.css     # Tailwind + custom CSS
└── App.jsx            # Root component
```

## API Endpoints Used

- **Current Weather**: `GET /weather?q={city}&units=metric&appid={key}`
- **5-Day Forecast**: `GET /forecast?q={city}&units=metric&appid={key}`
- **By Coordinates**: `GET /weather?lat={lat}&lon={lon}&units=metric&appid={key}`

## Supported Cities

The app includes autocomplete for major Pakistani cities:
- Islamabad
- Karachi
- Lahore
- Faisalabad
- Multan
- Peshawar
- Quetta
- Hyderabad
- Rawalpindi
- Sialkot

## Features in Detail

### Search & Suggestions
- Real-time search with Pakistani city suggestions
- Keyboard navigation (arrow keys, enter, escape)
- Favorite cities appear in suggestions
- Geolocation button for current location

### Weather Display
- Large temperature display with weather icons
- Comprehensive weather metrics in organized grid
- Dynamic background colors based on weather conditions
- Favorite star toggle for each city

### Forecasts
- **Hourly**: Next 24 hours with temperature chart
- **Daily**: 5-day forecast with min/max temperatures
- Interactive charts with hover tooltips
- Weather icons for each time period

### Theme System
- Automatic dark/light mode detection
- Manual toggle with smooth transitions
- Persistent theme preference storage
- Optimized for both themes

### Favorites Management
- Add/remove cities from favorites
- Quick access to favorite cities
- Clear all favorites option
- Persistent storage across sessions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This project was created as a demonstration of modern React development practices. Feel free to fork and enhance!

## License

MIT License - Created by Umer Khan Id 402480

## Troubleshooting

### API Key Issues
- Ensure your API key is correctly added to `.env`
- Verify the key is active on OpenWeatherMap dashboard
- Check for any usage limits on your account

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Ensure Node.js version is 16 or higher
- Check for any missing dependencies

### Location Services
- Enable location permissions in your browser
- Location services work only on HTTPS in production
- Fallback to manual city search if location fails

