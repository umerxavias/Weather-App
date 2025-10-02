const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Pakistani cities for search suggestions
export const PAKISTANI_CITIES = [
  'Islamabad',
  'Karachi', 
  'Lahore',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Hyderabad',
  'Rawalpindi',
  'Sialkot'
];

class WeatherApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'WeatherApiError';
    this.status = status;
  }
}

const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.message || `HTTP error! status: ${response.status}`;
    throw new WeatherApiError(message, response.status);
  }
  return response.json();
};

export const weatherApi = {
  // Get current weather by city name
  getCurrentWeather: async (city) => {
    if (!API_KEY) {
      throw new WeatherApiError('API key is not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
    }

    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      return await handleApiResponse(response);
    } catch (error) {
      if (error instanceof WeatherApiError) {
        throw error;
      }
      throw new WeatherApiError('Failed to fetch weather data. Please check your internet connection.');
    }
  },

  // Get current weather by coordinates (for geolocation)
  getCurrentWeatherByCoords: async (lat, lon) => {
    if (!API_KEY) {
      throw new WeatherApiError('API key is not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
    }

    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      return await handleApiResponse(response);
    } catch (error) {
      if (error instanceof WeatherApiError) {
        throw error;
      }
      throw new WeatherApiError('Failed to fetch weather data. Please check your internet connection.');
    }
  },

  // Get 5-day forecast by city name
  getForecast: async (city) => {
    if (!API_KEY) {
      throw new WeatherApiError('API key is not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
    }

    const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      return await handleApiResponse(response);
    } catch (error) {
      if (error instanceof WeatherApiError) {
        throw error;
      }
      throw new WeatherApiError('Failed to fetch forecast data. Please check your internet connection.');
    }
  },

  // Get 5-day forecast by coordinates
  getForecastByCoords: async (lat, lon) => {
    if (!API_KEY) {
      throw new WeatherApiError('API key is not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
    }

    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      return await handleApiResponse(response);
    } catch (error) {
      if (error instanceof WeatherApiError) {
        throw error;
      }
      throw new WeatherApiError('Failed to fetch forecast data. Please check your internet connection.');
    }
  }
};

// Utility functions for weather data processing
export const weatherUtils = {
  // Get weather icon URL from OpenWeatherMap
  getIconUrl: (iconCode) => `https://openweathermap.org/img/wn/${iconCode}@2x.png`,

  // Format temperature
  formatTemp: (temp) => Math.round(temp),

  // Format wind speed
  formatWindSpeed: (speed) => `${Math.round(speed * 3.6)} km/h`, // Convert m/s to km/h

  // Format visibility
  formatVisibility: (visibility) => `${(visibility / 1000).toFixed(1)} km`,

  // Format timestamp to time
  formatTime: (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  },

  // Format date
  formatDate: (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  },

  // Get weather background class based on weather condition
  getWeatherBackground: (weatherMain) => {
    const weatherMap = {
      'Clear': 'weather-clear',
      'Clouds': 'weather-clouds',
      'Rain': 'weather-rain',
      'Drizzle': 'weather-rain',
      'Snow': 'weather-snow',
      'Thunderstorm': 'weather-thunderstorm',
      'Mist': 'weather-mist',
      'Smoke': 'weather-mist',
      'Haze': 'weather-mist',
      'Dust': 'weather-mist',
      'Fog': 'weather-mist',
      'Sand': 'weather-mist',
      'Ash': 'weather-mist',
      'Squall': 'weather-thunderstorm',
      'Tornado': 'weather-thunderstorm'
    };
    
    return weatherMap[weatherMain] || 'weather-default';
  },

  // Process hourly forecast data (next 24 hours)
  processHourlyForecast: (forecastData) => {
    if (!forecastData?.list) return [];
    
    // Get next 8 entries (24 hours with 3-hour intervals)
    return forecastData.list.slice(0, 8).map(item => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        hour12: true
      }),
      temp: Math.round(item.main.temp),
      icon: item.weather[0].icon,
      description: item.weather[0].description
    }));
  },

  // Process daily forecast data (5 days)
  processDailyForecast: (forecastData) => {
    if (!forecastData?.list) return [];
    
    // Group by day and get one entry per day (around noon)
    const dailyData = {};
    
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toDateString();
      
      // Get the entry closest to noon (12:00)
      if (!dailyData[dateKey] || Math.abs(date.getHours() - 12) < Math.abs(new Date(dailyData[dateKey].dt * 1000).getHours() - 12)) {
        dailyData[dateKey] = item;
      }
    });

    return Object.values(dailyData).slice(0, 5).map(item => ({
      date: weatherUtils.formatDate(item.dt),
      temp: Math.round(item.main.temp),
      tempMin: Math.round(item.main.temp_min),
      tempMax: Math.round(item.main.temp_max),
      icon: item.weather[0].icon,
      description: item.weather[0].description,
      humidity: item.main.humidity,
      windSpeed: weatherUtils.formatWindSpeed(item.wind.speed)
    }));
  }
};

