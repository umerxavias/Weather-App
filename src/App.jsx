import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { WeatherPage } from './pages/WeatherPage';

function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <WeatherPage />
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;

