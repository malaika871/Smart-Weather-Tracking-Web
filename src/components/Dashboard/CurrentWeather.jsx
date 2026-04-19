import React from 'react';
import { motion } from 'framer-motion';
import WindAnimation from '../UI/WindAnimation';
import { useTheme } from '../../context/ThemeContext';

const CurrentWeather = ({ data }) => {
  const { darkMode } = useTheme();
  if (!data) return null;

  const { current, location } = data;
  const weatherIcon = `https://openweathermap.org/img/wn/${current.weather.icon}@4x.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card p-6 col-span-2 transition-all duration-300 ${
        darkMode ? 'bg-gray-900/50' : 'bg-white/50'
      }`}
    >
      <div className="text-center mb-6">
        <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {location.city}, {location.country}
        </h2>      
    </div>

      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="text-center">
          <img 
  src={weatherIcon} 
  alt={current.weather.description} 
  className="w-32 h-32 mx-auto"
  style={{ filter: 'brightness(1.2) saturate(1.3) drop-shadow(0 0 8px orange)' }}
/>
          <p className="text-gray-600 dark:text-gray-300 capitalize mt-2">{current.weather.description}</p>
        </div>

        <div className="text-center">
          <div className={`text-7xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {Math.round(current.temp)}°C </div>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Feels like {Math.round(current.feels_like)}°C</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💧</span>
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Humidity: {current.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">📊</span>
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Pressure: {current.pressure} hPa</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">👁️</span>
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Visibility: {current.visibility} km</span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <WindAnimation speed={current.wind_speed} direction={current.wind_deg} />
      </div>

      <div className="mt-4 pt-4 border-t border-white/20 dark:border-gray-700/50">
        <div className="flex justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌅</span>
            <div>
              <span className="text-orange-500 dark:text-orange-400 font-semibold">Sunrise</span>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {new Date(current.sunrise * 1000).toLocaleTimeString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌇</span>
            <div>
              <span className="text-purple-500 dark:text-purple-400 font-semibold">Sunset</span>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {new Date(current.sunset * 1000).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentWeather;