import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Star, X } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { PAKISTANI_CITIES } from '../services/weatherApi';
import { useFavorites } from '../context/FavoritesContext';
import { clsx } from 'clsx';

export const SearchBar = ({ onSearch, onLocationRequest, isLoadingLocation }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const { favorites, isFavorite } = useFavorites();

  // Combine Pakistani cities with favorites for suggestions
  const allSuggestions = [...new Set([...favorites, ...PAKISTANI_CITIES])];

  useEffect(() => {
    if (query.trim()) {
      const filtered = allSuggestions.filter(city =>
        city.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
      setQuery('');
    }
  };

  const handleSuggestionClick = (city) => {
    onSearch(city);
    setQuery('');
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionClick(suggestions[selectedIndex]);
        } else if (query.trim()) {
          handleSubmit(e);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const clearQuery = () => {
    setQuery('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => query.trim() && setShowSuggestions(true)}
            className="pl-10 pr-20 h-12 text-base"
          />
          
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={clearQuery}
                className="h-8 w-8 hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
            
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onLocationRequest}
              disabled={isLoadingLocation}
              className="h-8 w-8 hover:bg-muted"
              title="Use current location"
            >
              <MapPin className={clsx(
                "w-4 h-4",
                isLoadingLocation && "animate-pulse"
              )} />
            </Button>
          </div>
        </div>
      </form>

      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-1 bg-popover border rounded-md shadow-lg z-50 max-h-60 overflow-y-auto"
          >
            {suggestions.map((city, index) => (
              <motion.button
                key={city}
                type="button"
                onClick={() => handleSuggestionClick(city)}
                className={clsx(
                  "w-full px-4 py-3 text-left hover:bg-accent transition-colors flex items-center justify-between",
                  selectedIndex === index && "bg-accent",
                  index === 0 && "rounded-t-md",
                  index === suggestions.length - 1 && "rounded-b-md"
                )}
              >
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  {city}
                </span>
                {isFavorite(city) && (
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

