import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { weatherUtils } from '../services/weatherApi';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border rounded-lg p-3 shadow-lg">
        <p className="font-semibold">{label}</p>
        <p className="text-primary">
          Temperature: {payload[0].value}°C
        </p>
      </div>
    );
  }
  return null;
};

export const HourlyForecast = ({ forecast }) => {
  if (!forecast) return null;

  const hourlyData = weatherUtils.processHourlyForecast(forecast);

  if (hourlyData.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>24-Hour Forecast</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Hourly cards */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3 mb-6">
            {hourlyData.map((hour, index) => (
              <motion.div
                key={index}
                className="text-center p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-xs text-muted-foreground mb-2">{hour.time}</p>
                <img
                  src={weatherUtils.getIconUrl(hour.icon)}
                  alt={hour.description}
                  className="w-8 h-8 mx-auto mb-2"
                />
                <p className="font-semibold text-sm">{hour.temp}°</p>
              </motion.div>
            ))}
          </div>

          {/* Temperature chart */}
          <motion.div
            className="h-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <XAxis 
                  dataKey="time" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                />
                <YAxis 
                  hide
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

