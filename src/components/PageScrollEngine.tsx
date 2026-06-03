'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';

export const PageScrollEngine = () => {
  useScrollProgress((p) => {
    const sections = document.querySelectorAll('.stack-section') as NodeListOf<HTMLElement>;

    sections.forEach((sec, i) => {
      // p is scrollY / vh
      // For section i being covered: sectionProgress = p - i
      const coveringP = p - i;

      if (coveringP > 0 && coveringP < 1) {
        // It is being covered by the next section
        const scaleAmount = 1 - (coveringP * 0.05); // Very slight shrink (max 5%)
        const opacityAmount = 1 - coveringP; // Fade down to 0 opacity
        const blurAmount = coveringP * 8; // Max 8px blur
        const brightnessAmount = 1 - coveringP * 0.3; // Dim brightness down to 0.7
        
        sec.style.transform = `translateZ(0) scale(${scaleAmount})`;
        sec.style.opacity = `${opacityAmount}`;
        sec.style.filter = `blur(${blurAmount}px) brightness(${brightnessAmount})`;
        sec.style.visibility = 'visible';
      } else if (coveringP >= 1) {
        // Fully covered
        sec.style.opacity = '0';
        sec.style.visibility = 'hidden';
      } else {
        // Normal state (Not yet covered)
        sec.style.transform = 'translateZ(0) scale(1)';
        sec.style.opacity = '1';
        sec.style.filter = 'none';
        sec.style.visibility = 'visible';
      }
    });
  });

  return null;
};

export default PageScrollEngine;
