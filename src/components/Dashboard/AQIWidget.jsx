import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const AQIWidget = ({ aqi }) => {
  const { darkMode } = useTheme();
  if (!aqi) return null;

  const getBackgroundColor = (level) => {
    const colors = {
      'Good': 'bg-green-500/20 border-green-500',
      'Fair': 'bg-yellow-500/20 border-yellow-500',
      'Moderate': 'bg-orange-500/20 border-orange-500',
      'Poor': 'bg-red-500/20 border-red-500',
      'Very Poor': 'bg-red-800/20 border-red-800',
    };
    return colors[level] || 'bg-gray-500/20';
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`glass-card p-6 border-2 ${getBackgroundColor(aqi.level)} transition-all duration-300`}
    >
      <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Air Quality Index
        </h3>
      
      <div className="text-center mb-4">
        <div className="text-5xl font-bold">{aqi.aqi}</div>
        <p className="text-lg font-semibold mt-2">{aqi.level}</p>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>PM2.5</span>
            <span className="font-semibold">{aqi.pm2_5} µg/m³</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div 
              className="bg-gradient-to-r from-green-500 to-red-500 h-2 rounded-full" 
              style={{ width: `${Math.min(100, (aqi.pm2_5 / 300) * 100)}%` }}
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-sm">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>PM10</span>
            <span className="font-semibold">{aqi.pm10} µg/m³</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div 
              className="bg-gradient-to-r from-green-500 to-red-500 h-2 rounded-full" 
              style={{ width: `${Math.min(100, (aqi.pm10 / 400) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AQIWidget;