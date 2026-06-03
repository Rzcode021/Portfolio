'use client';

import React, { createContext, useContext, useRef } from 'react';
// Force Next.js cache invalidation
import { useTheme } from '@/hooks/useTheme';

interface ThemeContextType {
  theme: 'light' | 'dark';
  triggerThemeToggle: (btnRect: DOMRect) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeContext = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within a ThemeProvider');
  return ctx;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, toggleTheme } = useTheme();
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const triggerThemeToggle = (btnRect: DOMRect) => {
    // Cinematic toggle
    const isDark = document.documentElement.dataset.theme === 'dark';
    const nextIsDark = !isDark;
    
    const overlay = document.createElement('div');
    overlayRef.current = overlay;
    
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Transition overlay color
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.zIndex = '9999';
    overlay.style.pointerEvents = 'none';
    overlay.style.background = nextIsDark ? '#0a0908' : '#f5f0e8';
    overlay.style.clipPath = `circle(0px at ${btnCenterX}px ${btnCenterY}px)`;
    overlay.style.transition = 'clip-path 600ms cubic-bezier(0.22, 1, 0.36, 1)';
    
    document.body.appendChild(overlay);

    // Flash element for added drama
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.inset = '0';
    flash.style.zIndex = '10000';
    flash.style.pointerEvents = 'none';
    flash.style.background = nextIsDark ? 'rgba(50, 40, 100, 0.8)' : 'rgba(255, 200, 50, 0.8)';
    flash.style.opacity = '0';
    flash.style.transition = 'opacity 300ms ease';
    document.body.appendChild(flash);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Expand circle to cover viewport (150% is safe)
        overlay.style.clipPath = `circle(150vw at ${btnCenterX}px ${btnCenterY}px)`;
        flash.style.opacity = '0.15';
      });
    });

    // Flip data-theme halfway through
    setTimeout(() => {
      toggleTheme();
    }, 300);

    // Fade out flash
    setTimeout(() => {
      flash.style.opacity = '0';
    }, 400);

    // Cleanup
    setTimeout(() => {
      if (overlayRef.current && overlayRef.current.parentNode) {
        overlayRef.current.parentNode.removeChild(overlayRef.current);
      }
      if (flash.parentNode) {
        flash.parentNode.removeChild(flash);
      }
    }, 700);
  };

  return (
    <ThemeContext.Provider value={{ theme, triggerThemeToggle }}>
      {children}
    </ThemeContext.Provider>
  );
};
