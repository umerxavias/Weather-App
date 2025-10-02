import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, AlertCircle } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { WeatherCard } from '../components/WeatherCard';
import { HourlyForecast } from '../components/HourlyForecast';
import { DailyForecast } from '../components/DailyForecast';
import { FavoriteCities } from '../components/FavoriteCities';
import { ThemeToggle } from '../components/ThemeToggle';
import { LoadingCard } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { useWeather } from '../hooks/useWeather';
import { useGeolocation } from '../hooks/useGeolocation';
import { weatherUtils } from '../services/weatherApi';
import { clsx } from 'clsx';

export const WeatherPage = () => {
  const [currentCity, setCurrentCity] = useState('');
  const { weather, forecast, loading, error, fetchWeatherData, fetchWeatherByCoords, refreshWeather } = useWeather();
  const { location, loading: locationLoading, error: locationError, getCurrentLocation } = useGeolocation();

  // Auto-fetch weather for location when available
  useEffect(() => {
    if (location) {
      fetchWeatherByCoords(location.latitude, location.longitude);
    }
  }, [location]);

  // Set current city when weather data is loaded
  useEffect(() => {
    if (weather?.name) {
      setCurrentCity(weather.name);
    }
  }, [weather]);

  const handleSearch = (city) => {
    setCurrentCity(city);
    fetchWeatherData(city);
  };

  const handleLocationRequest = () => {
    getCurrentLocation();
  };

  const handleRefresh = () => {
    if (currentCity) {
      refreshWeather();
    }
  };

  const weatherBg = weather ? weatherUtils.getWeatherBackground(weather.weather[0].main) : 'weather-default';

  return (
    <div className={clsx(
      "min-h-screen transition-all duration-1000",
      weatherBg
    )}>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="p-6 pb-0"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Cloud className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">Weather App</h1>
                <p className="text-sm text-muted-foreground">Created by Umer Khan Id 402480</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </motion.header>

        {/* Main content */}
        <main className="p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <SearchBar
                onSearch={handleSearch}
                onLocationRequest={handleLocationRequest}
                isLoadingLocation={locationLoading}
              />
            </motion.div>

            {/* Location error */}
            {locationError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto"
              >
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-center">
                  <AlertCircle className="w-5 h-5 text-destructive mx-auto mb-2" />
                  <p className="text-sm text-destructive">{locationError}</p>
                </div>
              </motion.div>
            )}

            {/* Loading state */}
            {loading && (
              <LoadingCard 
                title="Fetching weather data..."
                description="Please wait while we get the latest information"
              />
            )}

            {/* Error state */}
            {error && !loading && (
              <ErrorMessage
                title="Failed to load weather data"
                message={error}
                onRetry={handleRefresh}
                className="max-w-md mx-auto"
              />
            )}

            {/* Weather content */}
            {weather && !loading && !error && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main weather and forecasts */}
                <div className="lg:col-span-2 space-y-6">
                  <WeatherCard
                    weather={weather}
                    onRefresh={handleRefresh}
                    isRefreshing={loading}
                  />
                  <HourlyForecast forecast={forecast} />
                  <DailyForecast forecast={forecast} />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <FavoriteCities
                    onCitySelect={handleSearch}
                    currentCity={currentCity}
                  />
                </div>
              </div>
            )}

            {/* Welcome state */}
            {!weather && !loading && !error && (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Cloud className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">Welcome to Weather App</h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                  Search for a city or use your current location to get started with real-time weather information.
                </p>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Popular Pakistani cities:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['Islamabad', 'Karachi', 'Lahore', 'Faisalabad'].map((city) => (
                      <button
                        key={city}
                        onClick={() => handleSearch(city)}
                        className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm transition-colors"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

