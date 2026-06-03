import React from 'react';
import SkillsNodeGraph from '../ui/SkillsNodeGraph';

export const Skills = () => {
  return (
    <div className="stack-section relative" id="sec-skills" style={{ zIndex: 30 }}>
      <div className="section-inner h-full flex flex-col relative z-10">
        <div className="flex flex-col items-center mb-4 md:mb-8 flex-shrink-0">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] flex items-center gap-[10px] mb-[1rem] before:content-[''] before:w-[20px] before:h-[1px] before:bg-[var(--accent)] after:content-[''] after:w-[20px] after:h-[1px] after:bg-[var(--accent)]">
            {"// 02 — Skills"}
          </p>
          <h2 className="sec-title text-center">What I work with</h2>
        </div>

        <div className="flex-1 w-full flex items-center justify-center min-h-0">
          <SkillsNodeGraph />
        </div>
      </div>
    </div>
  );
};

export default Skills;
