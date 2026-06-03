import React from 'react';

export const About = () => {
  return (
    <div className="stack-section" id="sec-about" style={{ zIndex: 20 }}>
      <div className="section-inner h-full flex flex-col justify-center">
        <div className="w-full flex flex-col md:flex-row gap-10 md:gap-20 items-center justify-between">
          
          <div className="flex-shrink-0 hidden md:block">
            <div id="about-photo-spot" className="w-[300px] h-[300px]" />
          </div>

          <div className="flex-1 w-full max-w-xl">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] flex items-center gap-[10px] mb-[1.2rem] before:content-[''] before:w-[20px] before:h-[1px] before:bg-[var(--accent)]">
              {"// 01 — About"}
            </p>
            <h2 className="sec-title">A little<br />about me</h2>
            <p className="sec-sub mb-[2rem]">
              CSE student, problem solver, builder.
            </p>
            <div className="text-[13px] text-[var(--text2)] leading-[1.85] space-y-4">
              <p>
                I&apos;m Raunak Khan, a 2nd year Computer Science &amp; Engineering student passionate about <mark className="bg-[rgba(232,86,42,0.12)] text-[var(--text)] rounded-[3px] px-[4px] py-[1px] font-medium border-b border-[rgba(232,86,42,0.4)]">turning ideas</mark> into working software. From low-level systems programming to full-stack web apps, I enjoy the <mark className="bg-[rgba(232,86,42,0.12)] text-[var(--text)] rounded-[3px] px-[4px] py-[1px] font-medium border-b border-[rgba(232,86,42,0.4)]">full spectrum</mark> of CS.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me grinding competitive programming problems, contributing to open-source, or organizing events for my college coding club. I&apos;m <mark className="bg-[rgba(232,86,42,0.12)] text-[var(--text)] rounded-[3px] px-[4px] py-[1px] font-medium border-b border-[rgba(232,86,42,0.4)]">actively looking</mark> for internship opportunities where I can contribute, learn, and grow.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
