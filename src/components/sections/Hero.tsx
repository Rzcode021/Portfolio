'use client';

import React, { useRef } from 'react';
import Typewriter from '../ui/Typewriter';
import SweepingButton from '../ui/SweepingButton';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (idx: number) => {
    window.scrollTo({ top: idx * window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div ref={sectionRef} className="stack-section" id="sec-hero" style={{ zIndex: 10 }}>
      <div className="section-inner h-full flex flex-col justify-center pt-[60px] md:pt-[80px]">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">

          {/* Left Column */}
          <div className="flex-1 w-full max-w-xl">
            {/* <GlowPill className="mb-[1.2rem] animate-[fadeUp_0.6s_ease_out]">
              CSE Student · Available 2026
            </GlowPill> */}

            <h1 className="hero-h1 font-syne font-extrabold leading-[1.05] tracking-[-2px] mb-[1.5rem] animate-[fadeUp_0.6s_ease_out_0.1s_both]">
              <span className="block text-[clamp(28px,4vw,44px)] text-[var(--text2)] mb-2 tracking-tight">
                Hello, I&apos;m
              </span>
              <span className="block text-[clamp(52px,8vw,100px)] bg-clip-text text-transparent bg-[linear-gradient(90deg,#e8562a,#ff9060,#e8562a)] bg-[length:200%_auto] animate-[shimmer_3s_ease_infinite]">
                Raunak Khan.
              </span>
            </h1>

            <div className="flex items-center mb-[2rem] h-[36px] animate-[fadeUp_0.6s_ease_out_0.2s_both]">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 shadow-[0_0_15px_rgba(232,86,42,0.1)]">
                <span className="flex h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="font-mono text-[clamp(12px,1.5vw,14px)] text-[var(--accent)] font-semibold uppercase tracking-[0.1em]">
                  <Typewriter words={['Web Developer', 'Problem Solver', 'MERN Stack Developer']} />
                </span>
              </div>
            </div>

            <p className="text-[15px] md:text-[17px] leading-[1.8] text-[var(--text2)] max-w-[500px] mb-[2.5rem] animate-[fadeUp_0.6s_ease_out_0.3s_both]">
              2nd year CSE undergrad building software at the intersection of <span className="text-[var(--text)] font-medium">systems</span>, <span className="text-[var(--text)] font-medium">web</span>, and <span className="text-[var(--text)] font-medium">competitive programming</span> — one clean commit at a time.
            </p>

            <div className="flex flex-wrap items-center gap-[16px] animate-[fadeUp_0.6s_ease_out_0.4s_both]">
              <SweepingButton 
                text="View Projects" 
                onClick={() => scrollToSection(3)} 
                color="var(--accent)" 
              />
              
              <button
                onClick={() => scrollToSection(4)}
                className="group relative overflow-hidden flex items-center font-mono text-[12px] tracking-[0.2em] uppercase font-bold bg-transparent text-[var(--text)] border border-[var(--text2)] opacity-80 px-[32px] py-[18px] rounded-full cursor-pointer transition-all duration-500 hover:border-[var(--accent)] hover:opacity-100 hover:shadow-[0_0_30px_-5px_rgba(232,86,42,0.4)]"
              >
                {/* Background Fill Animation */}
                <div className="absolute inset-0 top-auto h-0 bg-[var(--accent)] transition-all duration-300 ease-out group-hover:h-full" />
                
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  Get in Touch
                </span>
              </button>
            </div>


          </div>

          {/* Right Column */}
          <div className="flex-shrink-0 animate-[fadeUp_0.6s_ease_out_0.6s_both]">
            <div id="hero-photo-spot" className="w-[260px] h-[260px]" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
