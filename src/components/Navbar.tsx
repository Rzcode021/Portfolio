'use client';

import React, { useEffect, useState } from 'react';
import { useThemeContext } from './ThemeProvider';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { theme, triggerThemeToggle } = useThemeContext();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, idx: number) => {
    e.preventDefault();
    window.scrollTo({ top: idx * window.innerHeight, behavior: 'smooth' });
  };

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] flex justify-center py-[14px] px-[20px] pointer-events-none">
      <nav 
        className={`
          pointer-events-auto flex items-center justify-between bg-[var(--nav-bg)]
          backdrop-blur-[18px] saturate-[1.6] border border-[var(--card-border)]
          shadow-[var(--clay-shadow)]
          transition-all duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)]
          ${scrolled ? 'max-w-[420px] rounded-full h-[44px] px-[18px] !shadow-[0_4px_24px_rgba(28,26,23,0.14),0_1px_6px_rgba(28,26,23,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] dark:!shadow-[0_4px_24px_rgba(0,0,0,0.45),0_1px_6px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.04)]' : 'w-full max-w-[1060px] rounded-[14px] h-[52px] px-[20px]'}
        `}
      >
        {/* Left Side: Logo */}
        <div className={`flex items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)] ${scrolled ? 'w-0 opacity-0' : 'w-[80px] opacity-100'}`}>
          <a 
            href="#" 
            onClick={(e) => scrollToSection(e, 0)}
            className={`
              font-syne font-extrabold text-[17px] tracking-[-0.4px] text-[var(--text)] whitespace-nowrap
            `}
          >
            <span className="text-[var(--accent)]">{"//"}</span> RK
          </a>
        </div>

        {/* Center: Links */}
        <div className={`flex items-center justify-center flex-1 gap-[1.2rem] md:gap-[1.8rem] transition-all duration-500 whitespace-nowrap`}>
          {navLinks.map((item, idx) => (
            <a 
              key={item}
              href="#"
              onClick={(e) => scrollToSection(e, idx)}
              className="text-[11px] tracking-[0.09em] uppercase text-[var(--text2)] hover:text-[var(--text)] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Side: Theme Toggle */}
        <div className={`flex items-center justify-end overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)] ${scrolled ? 'w-0 opacity-0' : 'w-[80px] opacity-100'}`}>
          <button
            onClick={(e) => triggerThemeToggle(e.currentTarget.getBoundingClientRect())}
            className={`flex-shrink-0 w-[32px] h-[32px] rounded-full bg-[var(--bg3)] border border-[var(--border)] flex items-center justify-center text-[14px] hover:rotate-12 cursor-pointer transition-transform duration-200`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? '☀' : '🌙'}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
