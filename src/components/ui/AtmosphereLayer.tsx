'use client';

import React, { useEffect, useState } from 'react';
import { useThemeContext } from '../ThemeProvider';

export const AtmosphereLayer: React.FC = () => {
  const { theme } = useThemeContext();
  const [stars, setStars] = useState<{ x: number; y: number; opacity: number; blur: number }[]>([]);

  useEffect(() => {
    // Generate 80 random stars once on mount
    const newStars = Array.from({ length: 80 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.1,
      blur: Math.random() > 0.5 ? 1 : 0
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden transition-colors duration-700 mix-blend-screen">
      {/* Sun/Moon Glow */}
      <div 
        className="absolute transition-all duration-700 ease-in-out"
        style={{
          top: theme === 'light' ? '-10vw' : '-10vw',
          left: theme === 'light' ? '-10vw' : 'auto',
          right: theme === 'dark' ? '-10vw' : 'auto',
          width: theme === 'light' ? '100vw' : '120vw',
          height: theme === 'light' ? '100vw' : '120vw',
          background: theme === 'light' 
            ? 'radial-gradient(circle, rgba(255,200,50,0.08) 0%, transparent 60%)'
            : 'radial-gradient(circle, rgba(255,220,120,0.045) 0%, transparent 50%)',
          borderRadius: '50%',
        }}
      />
      
      {/* Light Mode Sky Gradient */}
      <div 
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: 'linear-gradient(to bottom, rgba(180,210,255,0.04) 0%, transparent 40%)',
          opacity: theme === 'light' ? 1 : 0
        }}
      />

      {/* Dark Mode Stars */}
      <div 
        className="absolute inset-0 transition-opacity duration-800"
        style={{ opacity: theme === 'dark' ? 1 : 0 }}
      >
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.blur ? '2px' : '1px',
              height: star.blur ? '2px' : '1px',
              opacity: star.opacity,
              filter: star.blur ? 'blur(1px)' : 'none'
            }}
          />
        ))}
      </div>
    </div>
  );
};
