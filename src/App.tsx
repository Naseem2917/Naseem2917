import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Projects } from './components/projects/Projects';
import { TechStack } from './components/skills/TechStack';
import { ExperienceTimeline } from './components/experience/ExperienceTimeline';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#fcfcfd] text-slate-900 selection:bg-slate-900 selection:text-white antialiased font-sans">
      {/* 1. Fixed Architectural Navigation Bar */}
      <Navbar />

      {/* 2. Main Content Sections */}
      <main className="relative z-10">
        {/* Editorial Hero Section */}
        <Hero />

        {/* Academic Foundation & Background */}
        <About />

        {/* Verified Software Engineering Projects (PromptWise, DigitalPause, AI Code Typer, etc.) */}
        <Projects />

        {/* Technical Stack with Preserved 3D Physics Balls Simulation */}
        <TechStack />

        {/* Academic Track & Hackathon Leadership Timeline */}
        <ExperienceTimeline />

        {/* Direct Contact Hub & Resume Access */}
        <Contact />
      </main>

      {/* 3. Clean Editorial Footer */}
      <Footer />
    </div>
  );
};

export default App;
