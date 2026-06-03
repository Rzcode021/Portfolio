import React from 'react';
import Navbar from '@/components/Navbar';
import ScrollDots from '@/components/ui/ScrollDots';
import { AtmosphereLayer } from '@/components/ui/AtmosphereLayer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import PageScrollEngine from '@/components/PageScrollEngine';
import PlanetsLayer from '@/components/ui/PlanetsLayer';

export default function Home() {
  return (
    <>
      <PageScrollEngine />
      <Navbar />
      <ScrollDots />
      <AtmosphereLayer />
      <PlanetsLayer />
      
      <main className="page-stack" id="pageStack">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
