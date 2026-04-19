import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  const clouds = [
    { x: '10%', y: '20%', delay: 0, duration: 20 },
    { x: '60%', y: '10%', delay: 5, duration: 25 },
    { x: '30%', y: '60%', delay: 10, duration: 18 },
    { x: '80%', y: '70%', delay: 2, duration: 22 },
    { x: '50%', y: '40%', delay: 8, duration: 30 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {clouds.map((cloud, i) => (
        <motion.div
          key={i}
          className="absolute text-white/20 dark:text-white/5"
          initial={{ x: -100, y: cloud.y }}
          animate={{ x: '100vw', y: cloud.y }}
          transition={{
            duration: cloud.duration,
            delay: cloud.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg className="w-32 h-32" viewBox="0 0 100 100" fill="currentColor">
            <path d="M25,60 C15,60 10,50 15,42 C12,35 18,28 25,30 C30,20 45,20 50,28 C55,18 70,20 75,30 C82,28 88,35 85,42 C90,50 85,60 75,60 Z" />
          </svg>
        </motion.div>
      ))}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
    </div>
  );
};

export default AnimatedBackground;