import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer Text Ring Placeholder (Circle) */}
      <circle cx="100" cy="100" r="95" stroke="#5b8dd1" strokeWidth="6" />
      
      {/* Abstract B Shape */}
      <defs>
        <linearGradient id="logoGradient" x1="50" y1="30" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e11b22" />
          <stop offset="45%" stopColor="#e11b22" />
          <stop offset="55%" stopColor="#48277c" />
          <stop offset="100%" stopColor="#48277c" />
        </linearGradient>
        <filter id="shadow" x="0" y="0" width="200" height="200">
            <feDropShadow dx="2" dy="4" stdDeviation="2" floodOpacity="0.2"/>
        </filter>
      </defs>

      {/* Top Part (Reddish) */}
      <path 
        d="M70 40 H110 C140 40 150 60 150 80 C150 95 135 105 120 105 H70 V40 Z" 
        fill="#e11b22"
        style={{filter: 'url(#shadow)'}}
      />

      {/* Bottom Part (Purplish) */}
      <path 
        d="M70 105 H120 C145 105 155 120 155 140 C155 160 140 175 110 175 H70 V105 Z" 
        fill="#48277c"
        style={{filter: 'url(#shadow)'}}
      />
      
      {/* White separator line to simulate the split */}
      <path d="M65 105 H160" stroke="white" strokeWidth="4" />
      
      {/* Left decorative curve (Abstracting the ribbon look) */}
      <path d="M70 40 Q 50 40 50 60 Q 50 80 70 80" fill="#48277c" />
      <path d="M70 135 Q 50 135 50 155 Q 50 175 70 175" fill="#e11b22" />

    </svg>
  );
};