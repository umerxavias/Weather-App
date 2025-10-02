import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trash2, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { useFavorites } from '../context/FavoritesContext';

export const FavoriteCities = ({ onCitySelect, currentCity }) => {
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardContent className="text-center py-8">
            <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No favorite cities yet. Add some by clicking the star icon on weather cards!
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>Favorite Cities</span>
            </CardTitle>
            {favorites.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFavorites}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear All
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <AnimatePresence>
              {favorites.map((city, index) => (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group"
                >
                  <button
                    onClick={() => onCitySelect(city)}
                    className="flex items-center space-x-3 flex-1 text-left"
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className={`font-medium ${
                      currentCity === city ? 'text-primary' : ''
                    }`}>
                      {city}
                    </span>
                    {currentCity === city && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromFavorites(city)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

