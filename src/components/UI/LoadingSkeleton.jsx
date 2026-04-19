import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="h-8 w-48 bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse mb-4" />
        <div className="h-32 w-32 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse mx-auto" />
        <div className="h-12 w-36 bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse mx-auto mt-4" />
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded-xl animate-pulse" />
          <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="glass-card p-4">
            <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto mb-3" />
            <div className="h-12 w-12 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse mx-auto mb-3" />
            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;