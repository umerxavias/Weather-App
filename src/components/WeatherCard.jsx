import React from 'react';
import { motion } from 'framer-motion';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Sunrise, 
  Sunset, 
  Star,
  RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { weatherUtils } from '../services/weatherApi';
import { useFavorites } from '../context/FavoritesContext';
import { clsx } from 'clsx';

export const WeatherCard = ({ weather, onRefresh, isRefreshing }) => {
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!weather) return null;

  const {
    name,
    main: { temp, feels_like, humidity, pressure },
    weather: [{ main: weatherMain, description, icon }],
    wind: { speed },
    visibility,
    sys: { sunrise, sunset, country }
  } = weather;

  const weatherBg = weatherUtils.getWeatherBackground(weatherMain);
  const iconUrl = weatherUtils.getIconUrl(icon);
  const isFav = isFavorite(name);

  const weatherStats = [
    {
      label: 'Feels like',
      value: `${weatherUtils.formatTemp(feels_like)}°C`,
      icon: Thermometer,
      color: 'text-orange-500'
    },
    {
      label: 'Humidity',
      value: `${humidity}%`,
      icon: Droplets,
      color: 'text-blue-500'
    },
    {
      label: 'Wind Speed',
      value: weatherUtils.formatWindSpeed(speed),
      icon: Wind,
      color: 'text-gray-500'
    },
    {
      label: 'Visibility',
      value: weatherUtils.formatVisibility(visibility),
      icon: Eye,
      color: 'text-purple-500'
    },
    {
      label: 'Sunrise',
      value: weatherUtils.formatTime(sunrise),
      icon: Sunrise,
      color: 'text-yellow-500'
    },
    {
      label: 'Sunset',
      value: weatherUtils.formatTime(sunset),
      icon: Sunset,
      color: 'text-orange-600'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden relative">
        {/* Background gradient */}
        <div className={clsx(
          "absolute inset-0 opacity-10",
          weatherBg
        )} />
        
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CardTitle className="text-2xl font-bold">
                {name}, {country}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleFavorite(name)}
                className="h-8 w-8"
              >
                <Star className={clsx(
                  "w-5 h-5 transition-colors",
                  isFav ? "text-yellow-500 fill-current" : "text-muted-foreground"
                )} />
              </Button>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="h-8 w-8"
            >
              <RefreshCw className={clsx(
                "w-4 h-4",
                isRefreshing && "animate-spin"
              )} />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="relative">
          {/* Main weather display */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <motion.img
                src={iconUrl}
                alt={description}
                className="w-20 h-20"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 200, 
                  damping: 15,
                  delay: 0.2 
                }}
              />
              <div>
                <motion.div
                  className="text-5xl font-bold"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {weatherUtils.formatTemp(temp)}°C
                </motion.div>
                <motion.p
                  className="text-muted-foreground capitalize text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {description}
                </motion.p>
              </div>
            </div>
          </div>

          {/* Weather stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {weatherStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <stat.icon className={clsx("w-5 h-5", stat.color)} />
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-semibold">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pressure info */}
          <motion.div
            className="mt-4 p-3 rounded-lg bg-muted/30 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <p className="text-sm text-muted-foreground">Atmospheric Pressure</p>
            <p className="font-semibold text-lg">{pressure} hPa</p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

