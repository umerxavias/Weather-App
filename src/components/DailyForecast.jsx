import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Wind } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { weatherUtils } from '../services/weatherApi';

export const DailyForecast = ({ forecast }) => {
  if (!forecast) return null;

  const dailyData = weatherUtils.processDailyForecast(forecast);

  if (dailyData.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>5-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dailyData.map((day, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Date */}
                <div className="flex-1">
                  <p className="font-semibold">{day.date}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {day.description}
                  </p>
                </div>

                {/* Weather icon */}
                <div className="flex items-center space-x-4">
                  <img
                    src={weatherUtils.getIconUrl(day.icon)}
                    alt={day.description}
                    className="w-10 h-10"
                  />

                  {/* Temperature range */}
                  <div className="text-right min-w-[80px]">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-lg">{day.temp}°</span>
                      <span className="text-sm text-muted-foreground">
                        {day.tempMin}°/{day.tempMax}°
                      </span>
                    </div>
                  </div>

                  {/* Weather details */}
                  <div className="hidden md:flex items-center space-x-4 text-sm text-muted-foreground min-w-[120px]">
                    <div className="flex items-center space-x-1">
                      <Droplets className="w-4 h-4" />
                      <span>{day.humidity}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Wind className="w-4 h-4" />
                      <span>{day.windSpeed}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

