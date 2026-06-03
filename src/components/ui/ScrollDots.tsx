'use client';

import React, { useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export const ScrollDots: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionsCount = 5;

  const scrollToSection = (idx: number) => {
    window.scrollTo({ top: idx * window.innerHeight, behavior: 'smooth' });
  };

  useScrollProgress((p) => {
    const newIdx = Math.max(0, Math.min(sectionsCount - 1, Math.round(p)));
    if (newIdx !== activeIdx) {
      setActiveIdx(newIdx);
    }
  });

  return (
    <div className="fixed right-[20px] top-1/2 -translate-y-1/2 z-[900] flex flex-col items-center gap-[12px] py-2">
      {/* 1px vertical line connecting dots */}
      <div className="absolute top-0 bottom-0 w-[1px] bg-[var(--border)] -z-10" />
      
      {Array.from({ length: sectionsCount }).map((_, idx) => (
        <div
          key={idx}
          className={`
            w-[8px] h-[8px] rounded-full border-[1.5px] border-[var(--text3)] bg-[var(--bg)] cursor-pointer
            transition-all duration-300 relative group
            ${idx === activeIdx ? '!w-[10px] !h-[10px] !bg-[var(--accent)] !border-[var(--accent)] shadow-[0_0_8px_rgba(232,86,42,0.6)] my-2' : ''}
          `}
          onClick={() => scrollToSection(idx)}
          aria-label={`Go to section ${idx + 1}`}
        />
      ))}
    </div>
  );
};

export default ScrollDots;
