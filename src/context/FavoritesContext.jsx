import React, { createContext, useContext, useEffect, useState } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('weather-app-favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem('weather-app-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (city) => {
    setFavorites(prev => {
      const cityName = typeof city === 'string' ? city : city.name;
      if (prev.some(fav => fav.toLowerCase() === cityName.toLowerCase())) {
        return prev; // Already exists
      }
      return [...prev, cityName];
    });
  };

  const removeFromFavorites = (city) => {
    setFavorites(prev => {
      const cityName = typeof city === 'string' ? city : city.name;
      return prev.filter(fav => fav.toLowerCase() !== cityName.toLowerCase());
    });
  };

  const isFavorite = (city) => {
    const cityName = typeof city === 'string' ? city : city.name;
    return favorites.some(fav => fav.toLowerCase() === cityName.toLowerCase());
  };

  const toggleFavorite = (city) => {
    if (isFavorite(city)) {
      removeFromFavorites(city);
    } else {
      addToFavorites(city);
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite,
    clearFavorites
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

