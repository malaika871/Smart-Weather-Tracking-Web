import React from 'react';
import { motion } from 'framer-motion';

const pakistanPlaces = [
  { name: 'Amir Kalasa', region: 'Gilgit-Baltistan', description: 'Beautiful valley in northern Pakistan' },
  { name: 'Hunza', region: 'Gilgit-Baltistan', description: 'Paradise on Earth' },
  { name: 'Skardu', region: 'Gilgit-Baltistan', description: 'Gateway to the mountains' },
  { name: 'Naran', region: 'Khyber Pakhtunkhwa', description: 'Stunning lake views' },
  { name: 'Murree', region: 'Punjab', description: 'The Queen of Hills' },
];

const PakistanWeather = ({ onSelectCity }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 mb-6"
    >
      <div className="text-center mb-4">
        <span className="text-4xl">🇵🇰</span>
        <h3 className="text-xl font-bold gradient-text mt-2">Beautiful Pakistan</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">Explore amazing locations</p>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {pakistanPlaces.map((place, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCity(place.name, 'PK')}
            className="p-3 rounded-xl bg-gradient-to-r from-green-500/20 to-white/20 hover:from-green-500/30 transition-all text-left"
          >
            <div className="font-semibold">{place.name}</div>
            <div className="text-xs text-gray-500">{place.region}</div>
            <div className="text-xs text-gray-400 mt-1">{place.description}</div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default PakistanWeather;