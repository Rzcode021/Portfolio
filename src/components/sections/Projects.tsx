import React from 'react';
import ProjectAccordion from '../ui/ProjectAccordion';

export const Projects = () => {
  return (
    <div className="stack-section" id="sec-projects" style={{ zIndex: 40 }}>
      <div className="section-inner h-full flex flex-col relative z-10">
        <div className="flex flex-col items-center mb-4 md:mb-6 flex-shrink-0">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] flex items-center gap-[10px] mb-[0.8rem] before:content-[''] before:w-[20px] before:h-[1px] before:bg-[var(--accent)] after:content-[''] after:w-[20px] after:h-[1px] after:bg-[var(--accent)]">
            {"// 03 — Projects"}
          </p>
          <h2 className="sec-title text-center text-3xl md:text-4xl leading-normal md:leading-normal">Things I&apos;ve built</h2>
        </div>
        
        <div className="flex-1 w-full flex items-center justify-center min-h-0">
          <ProjectAccordion />
        </div>
      </div>
    </div>
  );
};

export default Projects;
