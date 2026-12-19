import React from 'react';

const SkilledGlobalArch = () => {
  return (
    <div className="w-full max-w-3xl  select-none">
      <svg
        viewBox="0 0 800 320"
        className=" w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="skilledGlobalTextArc"
            d="M 110 202 A 290 155 0 0 1 690 202"
            fill="none"
          />

          <filter id="archGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="archStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5cd5c" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#fff3c4" stopOpacity="1" />
            <stop offset="100%" stopColor="#f5cd5c" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <text
          fill="#fff3c4"
          fontSize="48"
          fontWeight= "800"
          letterSpacing="10"
          className="uppercase"
          transform="translate(0 -20)"
        >
          <textPath
            href="#skilledGlobalTextArc"
            startOffset="50%"
            textAnchor="middle"
            dominantBaseline="auto"
          >
            SKILLED GLOBAL
          </textPath>
        </text>

        {/* <path
          d="M 150 250 L 150 225 A 250 120 0 0 1 650 225 L 650 250 Z"
          transform="translate(10 0)"
          fill="none"
          stroke="url(#archStrokeGrad)"
          strokeWidth="3"
          strokeLinejoin="round"
          filter="url(#archGlow)"
        /> */}
      </svg>
    </div>
  );
};

export default SkilledGlobalArch;
