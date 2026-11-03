import React from 'react';
import { Layers, Smartphone, Server, Database, Wrench, Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { TechStack3DPhysics } from './TechStack3DPhysics';

export const TechStack: React.FC = () => {
  return (
    <section id="skills" className="portfolio-section bg-[#ffffff] border-b border-slate-200">
      <div className="portfolio-container">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono mb-3">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span>03 &bull; TECHNICAL CAPABILITIES &amp; STACK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 tracking-tight">
              Tech Stack &amp; Core Competencies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mt-2 font-sans">
              Interactive 3D physics simulation of core technologies alongside verified development competencies.
            </p>
          </div>
        </div>

        {/* 1. Interactive 3D Ball Animation Playground (Preserved & Enhanced in Light Aesthetic) */}
        <div className="mb-14 rounded-2xl overflow-hidden border border-slate-200 shadow-card bg-slate-50">
          <TechStack3DPhysics />
        </div>

        {/* 2. Structured & Categorized Competencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Frontend Web Engineering */}
          <div className="editorial-card p-6 bg-white border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Frontend Web Engineering</h3>
                <span className="text-[11px] font-mono text-slate-500">Reactive UIs &amp; Micro-Interactions</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Component-driven web applications, TypeScript static typing, client-side caching, and modern PWA service workers.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {portfolioData.skills.frontend.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Android & Systems */}
          <div className="editorial-card p-6 bg-white border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Android &amp; Native Systems</h3>
                <span className="text-[11px] font-mono text-slate-500">Kotlin 2.0 &bull; Jetpack Compose</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Native Android apps with Material 3 UI, AccessibilityService node parsing, UsageEvents metrics, and zero-cloud offline privacy.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {portfolioData.skills.mobile_and_systems.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-50/60 border border-emerald-200/80 text-emerald-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Cloud Backends & Edge AI */}
          <div className="editorial-card p-6 bg-white border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Cloud Backend &amp; Edge AI</h3>
                <span className="text-[11px] font-mono text-slate-500">Serverless Workers &bull; Firebase</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Cloudflare edge worker proxies, Google Gemini API multi-model failover chains, Cloud Firestore real-time sync, and Node.js services.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {portfolioData.skills.backend_and_cloud.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-50/60 border border-blue-200/80 text-blue-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Core Academics, Networks & CS */}
          <div className="editorial-card p-6 bg-white border border-slate-200 md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Computer Science Foundations &amp; Networks</h3>
                <span className="text-[11px] font-mono text-slate-500">University Curriculum &bull; 9.06 CGPA Foundation</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              In-depth academic grounding in Computer Networks protocols, Operating Systems internals, Relational Database schemas, and algorithmic problem solving in C/C++, Java, and Python.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {portfolioData.skills.core_academics.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Workflow */}
          <div className="editorial-card p-6 bg-white border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Engineering Tools</h3>
                <span className="text-[11px] font-mono text-slate-500">Tooling &bull; CI/CD &bull; Debugging</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Standard developer workflow tools for debugging, testing endpoints, compiling native APKs, and managing Git code repositories.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {portfolioData.skills.tools.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
