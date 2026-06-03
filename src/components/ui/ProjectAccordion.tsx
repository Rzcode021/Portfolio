'use client';

import React, { useState } from 'react';
import { projectsData } from '@/lib/data';

export const ProjectAccordion = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <div className="w-full max-w-[1100px] mx-auto h-auto md:h-[420px] flex flex-col md:flex-row gap-4">
      {projectsData.map((proj, index) => {
        const isActive = hoveredIndex === index;

        return (
          <div
            key={proj.id}
            onMouseEnter={() => setHoveredIndex(index)}
            className={`
              relative overflow-hidden rounded-3xl transition-all duration-500 ease-out cursor-pointer
              border border-[var(--border)] bg-[var(--card)] shadow-[var(--clay-shadow)]
              flex-shrink-0
              ${isActive ? 'md:flex-[3.5] h-[300px] md:h-full' : 'md:flex-[1] h-[80px] md:h-full'}
            `}
            style={{
              borderColor: isActive ? proj.accentColor : 'var(--border)'
            }}
          >
            {/* INACTIVE STATE (Vertical Text on Desktop, Horizontal on Mobile) */}
            <div 
              className={`
                absolute inset-0 flex items-center justify-center p-6
                transition-opacity duration-500
                ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}
              `}
            >
              <div className="md:hidden flex items-center w-full justify-between">
                <span className="font-mono text-[12px] tracking-wider" style={{ color: proj.accentColor }}>{proj.id}</span>
                <span className="font-syne font-bold text-[18px]">{proj.title}</span>
              </div>
              <div 
                className="hidden md:flex items-center gap-6 whitespace-nowrap"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                <span className="font-mono text-[10px] tracking-wider" style={{ color: proj.accentColor }}>{proj.id}</span>
                <span className="font-syne font-bold text-[18px] text-[var(--text)]">{proj.title}</span>
              </div>
            </div>

            {/* ACTIVE STATE (Full Content) */}
            <div 
              className={`
                absolute inset-0 flex flex-col justify-end p-6 md:p-8
                transition-opacity duration-500 delay-100
                ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
            >
              {/* Background Glow */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at bottom right, ${proj.accentColor}, transparent 70%)`
                }}
              />

              <div className="relative z-10 flex flex-col h-full justify-between">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[12px] tracking-widest uppercase font-bold" style={{ color: proj.accentColor }}>
                    {proj.category}
                  </span>
                  <div 
                    className="text-[50px] md:text-[60px] font-syne font-extrabold leading-none opacity-10"
                    style={{
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundImage: `linear-gradient(135deg, ${proj.accentColor}, transparent)`
                    }}
                  >
                    {proj.id}
                  </div>
                </div>

                {/* Bottom Section */}
                <div>
                  <h3 className="font-syne font-bold text-[24px] md:text-[28px] tracking-[-0.5px] text-[var(--text)] mb-2">
                    {proj.title}
                  </h3>
                  
                  <p className="text-[13px] md:text-[14px] text-[var(--text2)] leading-[1.6] mb-4 max-w-md">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tags.map(tag => (
                      <span key={tag} className="text-[11px] px-3 py-1 rounded-full bg-[var(--bg)] text-[var(--text)] border border-[var(--border)]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={proj.link}
                    className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-wider font-bold transition-colors"
                    style={{ color: proj.accentColor }}
                  >
                    View Project 
                    <span className="text-[16px]">↗</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default ProjectAccordion;
