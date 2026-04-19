import React from 'react';
import { motion } from 'framer-motion';

const WindAnimation = ({ speed, direction }) => {
  const windLines = [...Array(8)];

  return (
    <div className="relative h-32 w-full overflow-hidden">
      {windLines.map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full"
          style={{
            width: `${20 + Math.random() * 40}px`,
            top: `${20 + i * 12}px`,
            left: '-50px',
          }}
          animate={{
            x: ['0%', `${window.innerWidth + 100}%`],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 10 / (speed / 10),
            delay: i * 0.5,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
      <div className="text-center mt-2">
        <p className="text-2xl font-bold">{speed} <span className="text-sm">km/h</span></p>
        <p className="text-xs text-gray-500">Wind Direction: {direction}°</p>
      </div>
    </div>
  );
};

export default WindAnimation;