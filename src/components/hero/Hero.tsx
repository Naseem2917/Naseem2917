import React from 'react';
import { ArrowDown, Mail, ExternalLink, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#fafbfc] border-b border-slate-200">
      {/* Precision Blueprint Grid Texture */}
      <div className="absolute inset-0 bg-light-grid pointer-events-none opacity-50" />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/90 text-slate-700 text-xs font-mono mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available for Software Engineering Roles &bull; Mumbai / Remote</span>
        </div>

        {/* Name and Role Intro */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold block mb-2">
            Naseem Ahmad Shamiulla Khan
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-[1.18] max-w-3xl">
            Building full-stack web platforms and native Android applications.
          </h1>
        </div>

        {/* Clear, Professional Bio */}
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 font-sans">
          Third-year B.Sc. IT student at University of Mumbai (9.06 CGPA). Focused on building performant web applications with React 19 and TypeScript, privacy-first Android utilities with Kotlin, and edge APIs with Cloudflare Workers.
        </p>

        {/* Clean, Cohesive Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors shadow-sm"
          >
            <span>View Projects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-medium text-sm px-4 py-2.5 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors shadow-subtle"
          >
            <Mail className="w-3.5 h-3.5 text-slate-500" />
            <span>Contact</span>
          </a>

          <div className="flex items-center gap-3 pl-2 text-xs font-mono text-slate-500">
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors py-1"
            >
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              <span>Resume (.PDF)</span>
            </a>

            <span>&bull;</span>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors py-1"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Understated Tech Stack Badges */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 mr-2">Core Tech:</span>
          {['React 19', 'TypeScript', 'Kotlin Android', 'Cloudflare Workers', 'Firebase', 'Tailwind CSS'].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-mono shadow-subtle"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;
