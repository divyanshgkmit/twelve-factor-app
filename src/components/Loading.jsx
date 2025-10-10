import React from 'react';

const Loading = () => {
  return (
    <div
      className="flex items-center justify-center h-screen w-screen bg-white"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 border-2 border-t-transparent border-black rounded-full animate-spin" />
        <span className="text-lg font-medium text-gray-800">Loading...</span>
      </div>
    </div>
  );
};

export default Loading;
