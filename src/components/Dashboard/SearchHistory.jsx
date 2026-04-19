import React from 'react';
import { motion } from 'framer-motion';

const SearchHistory = ({ history, onSelect }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="glass-card p-4">
      <h3 className="text-lg font-semibold mb-3">Recent Searches</h3>
      <div className="space-y-2">
        {history.map((item, index) => (
          <motion.button
            key={item._id || index}
            whileHover={{ scale: 1.02, x: 5 }}
            onClick={() => onSelect(item.city, item.country)}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/20 transition-all"
          >
            <div className="flex justify-between items-center">
              <span>{item.city}, {item.country}</span>
              <span className="text-xs text-gray-500">{new Date(item.searchedAt).toLocaleDateString()}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;