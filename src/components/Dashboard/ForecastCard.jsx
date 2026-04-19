import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const ForecastCard = ({ day, index }) => {
  const { darkMode } = useTheme();
  const weatherIcon = `https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`glass-card p-4 text-center min-w-[120px] transition-all duration-300 ${
        darkMode ? 'bg-gray-800/50' : 'bg-white/50'
      }`}
    >
      <p className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>{day.day}</p>
      <img src={weatherIcon} alt={day.weather.description} className="w-16 h-16 mx-auto" />
      <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        {Math.round(day.temp_max)}°
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{Math.round(day.temp_min)}°</p>
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <p>💨 {Math.round(day.wind_speed)} km/h</p>
      </div>
    </motion.div>
  );
};

export default ForecastCard;