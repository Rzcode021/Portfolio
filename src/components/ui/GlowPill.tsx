import React from 'react';

export const GlowPill: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={`
      inline-flex items-center px-4 py-1.5 rounded-full
      bg-[rgba(232,86,42,0.12)] border border-[rgba(232,86,42,0.25)]
      text-[11px] font-mono tracking-widest uppercase text-[var(--accent)]
      dark:shadow-[0_0_12px_rgba(232,86,42,0.4)]
      shadow-[0_0_6px_rgba(232,86,42,0.2)]
      ${className}
    `}>
      {children}
    </div>
  );
};

export default GlowPill;
