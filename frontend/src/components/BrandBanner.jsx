import React from 'react';

const BrandBanner = () => {
  return (
    <div className="relative flex items-center w-full max-w-4xl h-44 px-8 overflow-hidden bg-gradient-to-r from-[#1e408a] via-[#163270] to-[#0f2250] rounded-lg select-none mb-6">
      {/* Background Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '90px 70px'
        }}
      />

      {/* Brand Content Container */}
      <div className="relative z-10 flex items-center">
        {/* 4-Point Sparkle Icon */}
        <svg
          className="w-11 h-11 mr-4 text-[#f5cd5c] shrink-0"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28 8C28 20 20 28 8 28C20 28 28 36 28 48C28 36 36 28 48 28C36 28 28 20 28 8Z"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49 9V17M45 13H53"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M12 43V49M9 46H15"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Brand Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-wide text-[#f5cd5c] whitespace-nowrap">
          SKILLED GLOBAL LLC
        </h1>

        {/* Glowing Curved Wave Line */}
        <svg
          className="w-64 sm:w-80 md:w-96 h-36 -ml-1 -mt-4 overflow-visible pointer-events-none"
          viewBox="0 0 360 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="waveGlow" x="-20%" y="-30%" width="140%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="waveGradient" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#f5cd5c" stopOpacity="0.9" />
              <stop offset="25%" stopColor="#fff3c4" stopOpacity="1" />
              <stop offset="70%" stopColor="#f5cd5c" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e8b52e" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d="M 2 74 C 30 0, 75 0, 125 65 C 165 115, 200 105, 240 90 C 280 75, 315 95, 360 112"
            stroke="#e8b52e"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.45"
            filter="url(#waveGlow)"
          />
          <path
            d="M 2 74 C 30 0, 75 0, 125 65 C 165 115, 200 105, 240 90 C 280 75, 315 95, 360 112"
            stroke="url(#waveGradient)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default BrandBanner;
