import React from 'react';

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
      {/* Spinning Circle */}
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      
      {/* Optional Loading Text */}
      <p className="text-gray-600 font-medium text-lg">{text}</p>
    </div>
  );
};

export default Loader;
