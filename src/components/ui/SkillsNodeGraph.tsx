'use client';

import React, { useEffect, useRef, useState } from 'react';
import { skillsData } from '@/lib/data';


export const SkillsNodeGraph = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  const [paths, setPaths] = useState<string[]>([]);
  const [dots, setDots] = useState<{ id: string, cx: number, cy: number }[]>([]);

  const leftSkills = skillsData.slice(0, 3);
  const rightSkills = skillsData.slice(3, 6);

  const calculatePaths = () => {
    if (!containerRef.current || !centerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const centerRect = centerRef.current.getBoundingClientRect();
    
    // Calculate center point relative to container
    const centerX = centerRect.left - containerRect.left + centerRect.width / 2;
    const centerY = centerRect.top - containerRect.top + centerRect.height / 2;
    
    const newPaths: string[] = [];
    const newDots: { id: string, cx: number, cy: number }[] = [];
    
    nodeRefs.current.forEach((node, i) => {
      if (!node) return;
      const nodeRect = node.getBoundingClientRect();
      
      const isLeft = i < 3;
      
      const nodeX = nodeRect.left - containerRect.left + nodeRect.width / 2;
      let nodeY = nodeRect.top - containerRect.top + nodeRect.height / 2;
      
      // Force at least 1px of height difference to prevent SVG zero-height bounding box bugs which break gradients
      if (Math.abs(nodeY - centerY) < 2) {
        nodeY += 2;
      }
      
      newDots.push({ id: `dot-${i}`, cx: nodeX, cy: nodeY });

      // Draw bezier curve
      // Control points pull horizontally
      const cp1X = centerX + (isLeft ? -100 : 100);
      const cp1Y = centerY; 
      
      const cp2X = nodeX + (isLeft ? 100 : -100);
      const cp2Y = nodeY;

      newPaths.push(
        `M ${centerX} ${centerY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${nodeX} ${nodeY}`
      );
    });
    
    setPaths(newPaths);
    setDots(newDots);
  };

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const runCalc = () => {
      calculatePaths();
    };

    // Run once fonts are ready to prevent initial distortion
    if (document.fonts) {
      document.fonts.ready.then(runCalc);
    } else {
      runCalc();
    }
    
    // Use ResizeObserver with debounce to prevent layout thrashing loops
    const observer = new ResizeObserver(() => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(runCalc, 50);
    });
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="w-full">
      {/* Mobile view: Stacked list */}
      <div className="flex flex-col gap-6 md:hidden">
        <div className="flex justify-center mb-8">
          <div id="skills-photo-spot-mobile" className="w-[120px] h-[120px] rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center">
            <span className="font-syne font-extrabold text-[28px] tracking-[-1px] text-[var(--text)]">
              <span className="text-[var(--accent)]">{"//"}</span> RK
            </span>
          </div>
        </div>
        {skillsData.map((skill, i) => (
          <div key={i} className="bg-[var(--card)] border border-[var(--border)] p-4 rounded-xl shadow-[var(--clay-shadow)]">
            <h3 className="font-mono text-[14px] text-[var(--accent)] font-bold mb-2 uppercase tracking-wider">{skill.category}</h3>
            <p className="text-[14px] text-[var(--text)] font-semibold">{skill.pills.join(' / ')}</p>
          </div>
        ))}
      </div>

      {/* Desktop view: Node Graph */}
      <div 
        ref={containerRef}
        className="hidden md:flex relative w-full max-w-[1100px] mx-auto items-center justify-between"
      >
        {/* SVG Canvas for lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="line-gradient-left" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="line-gradient-right" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {paths.map((d, i) => (
            <g key={i}>
              {/* Static background line */}
              <path 
                d={d} 
                fill="none" 
                stroke="var(--border)" 
                strokeWidth="1.5" 
                className="opacity-50"
              />
              {/* Flowing data line */}
              <path 
                d={d} 
                fill="none" 
                stroke={i < 3 ? "url(#line-gradient-left)" : "url(#line-gradient-right)"} 
                strokeWidth="2.5" 
                strokeDasharray="60 1000"
                className="animate-[flow_3s_cubic-bezier(0.4,0,0.2,1)_infinite]"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              {/* Glowing connection dot */}
              {dots[i] && (
                <circle 
                  cx={dots[i].cx} 
                  cy={dots[i].cy} 
                  r="4" 
                  fill="var(--accent)" 
                  className="animate-pulse"
                />
              )}
            </g>
          ))}
        </svg>

        {/* Left Column */}
        <div className="flex flex-col justify-between h-[360px] w-[300px] z-10">
          {leftSkills.map((skill, i) => (
            <div key={i} className="flex items-center justify-end gap-4 text-right group">
              <div className="flex flex-col">
                <h3 className="font-mono text-[12px] tracking-[0.1em] text-[var(--text2)] uppercase mb-1 transition-colors group-hover:text-[var(--accent)]">{skill.category}</h3>
                <p className="text-[14px] text-[var(--text)] font-semibold">{skill.pills.join(' / ')}</p>
              </div>
              <div 
                ref={(el) => { nodeRefs.current[i] = el; }}
                className="w-4 h-4 rounded-full bg-[var(--card)] border-[2px] border-[var(--accent)] flex-shrink-0 shadow-[0_0_10px_rgba(232,86,42,0.3)] z-10"
              />
            </div>
          ))}
        </div>

        {/* Center Node */}
        <div className="z-10 relative flex items-center justify-center">
          <div 
            ref={centerRef}
            id="skills-photo-spot" 
            className="w-[120px] h-[120px] flex-shrink-0 rounded-full bg-[var(--bg)] border-[2px] border-[var(--border)] flex items-center justify-center relative z-10 shadow-[var(--clay-shadow-lg)]"
          >
            <span className="font-syne font-extrabold text-[28px] tracking-[-1px] text-[var(--text)]">
              <span className="text-[var(--accent)]">{"//"}</span> RK
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col justify-between h-[360px] w-[300px] z-10">
          {rightSkills.map((skill, i) => (
            <div key={i + 3} className="flex items-center justify-start gap-4 text-left group">
              <div 
                ref={(el) => { nodeRefs.current[i + 3] = el; }}
                className="w-4 h-4 rounded-full bg-[var(--card)] border-[2px] border-[var(--accent)] flex-shrink-0 shadow-[0_0_10px_rgba(232,86,42,0.3)] z-10"
              />
              <div className="flex flex-col">
                <h3 className="font-mono text-[12px] tracking-[0.1em] text-[var(--text2)] uppercase mb-1 transition-colors group-hover:text-[var(--accent)]">{skill.category}</h3>
                <p className="text-[14px] text-[var(--text)] font-semibold">{skill.pills.join(' / ')}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SkillsNodeGraph;
