import React from 'react';
import ContactBento from '../ui/ContactBento';

export const Contact = () => {
  return (
    <div className="stack-section relative" id="sec-contact" style={{ zIndex: 50 }}>
      {/* Ember glow at top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(232,86,42,0.08) 0%, transparent 70%)'
        }}
      />

      <div className="section-inner h-full flex flex-col justify-center relative z-10 pt-[40px] md:pt-[60px]">
        <div className="flex flex-col items-center mb-4 md:mb-6 flex-shrink-0">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] flex items-center gap-[10px] mb-[0.5rem] before:content-[''] before:w-[20px] before:h-[1px] before:bg-[var(--accent)] after:content-[''] after:w-[20px] after:h-[1px] after:bg-[var(--accent)]">
            {"// 04 — Contact"}
          </p>
          <h2 className="sec-title text-center text-2xl md:text-3xl leading-normal md:leading-normal text-[var(--text)] drop-shadow-[0_0_20px_rgba(232,86,42,0.15)]">
            Let&apos;s connect
          </h2>
        </div>

        <div className="w-full flex flex-col items-center justify-center pt-2 pb-2">
          <ContactBento />
        </div>

        <div className="mt-4 md:mt-6 pt-4 border-t border-[var(--border2)] text-[11px] text-[var(--text3)] text-center font-mono flex-shrink-0">
          &copy; {new Date().getFullYear()} Raunak Khan. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Contact;
