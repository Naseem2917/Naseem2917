"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  CheckCircle,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Smartphone,
  Globe,
  Cpu,
  Layers,
  Download,
} from "lucide-react";
import { Project } from "@/types";

export interface ScrollingStoryProps {
  projects: Project[];
  title?: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

export const ScrollingFeatureShowcase: React.FC<ScrollingStoryProps> = ({
  projects,
  title = "Featured Engineering Work",
  subtitle = "Interactive scroll stories showcasing production applications spanning serverless AI web tools, native offline Android systems, and real-time platforms.",
  badge = "02 • VERIFIED SOFTWARE STORIES",
  className = "",
}) => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const activeProject = projects[activeProjectIndex] || projects[0];

  const projectStoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Preload and decode all project images in the background so scroll transitions have zero network lag
  useEffect(() => {
    projects.forEach((project) => {
      if (!project.image) return;
      const img = new Image();
      img.src = project.image;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [projects]);

  const scrollToStory = (index: number) => {
    const el = projectStoryRefs.current[index];
    if (el) {
      const topOffset = 100;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: "smooth",
      });
      setActiveProjectIndex(index);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const isExpanded = expandedId === activeProject.id;
  const isMobileProject = activeProject.id === "digitalpause";

  return (
    <section id="projects" className={`portfolio-section bg-[#f8fafc] border-b border-slate-200 ${className}`}>
      <div className="portfolio-container">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5 text-slate-500" />
              <span>{badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 tracking-tight">
              {title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 font-sans leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Quick Jump Story Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-slate-200 shadow-subtle">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => scrollToStory(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${activeProjectIndex === idx
                    ? "bg-slate-900 text-white font-semibold shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                title={`Jump to ${proj.title}`}
              >
                <span>0{idx + 1}</span>
                <span className="hidden sm:inline">{proj.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Interactive Scrolling Showcase */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Sequential Story Narrative Blocks */}
          <div className="lg:col-span-6 space-y-16 lg:space-y-24 py-2 lg:py-4">
            {projects.map((project, index) => {
              const isActive = activeProjectIndex === index;

              return (
                <motion.div
                  key={project.id}
                  ref={(el) => {
                    projectStoryRefs.current[index] = el;
                  }}
                  onViewportEnter={() => {
                    setActiveProjectIndex(index);
                  }}
                  viewport={{ margin: "-25% 0px -40% 0px", amount: "some" }}
                  className={`editorial-card p-6 sm:p-8 lg:p-10 rounded-2xl transition-all duration-300 relative ${isActive
                      ? "bg-white border-slate-300 shadow-card ring-1 ring-slate-900/5"
                      : "bg-white/80 border-slate-200 hover:border-slate-300 opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Top Story Header & Index Pill */}
                  <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${isActive ? "text-slate-900" : "text-slate-300"
                        }`}>
                        0{index + 1}
                      </span>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                        {project.category || "Production Application"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.id === "promptwise" && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 font-medium">
                          <Cpu className="w-3.5 h-3.5 text-slate-600" /> Edge AI
                        </span>
                      )}
                      {project.id === "digitalpause" && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 font-medium">
                          <Smartphone className="w-3.5 h-3.5 text-slate-600" /> Native Android
                        </span>
                      )}
                      {project.id === "ai-code-typer" && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 font-medium">
                          <Globe className="w-3.5 h-3.5 text-slate-600" /> Web App
                        </span>
                      )}
                      {project.id === "smart-complaint-box" && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 font-medium">
                          <Layers className="w-3.5 h-3.5 text-slate-600" /> Full-Stack
                        </span>
                      )}
                      {project.id === "whatsapp-clone" && (
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 font-medium">
                          <Globe className="w-3.5 h-3.5 text-slate-600" /> Real-Time
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Narrative */}
                  <div className="mb-4">
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 mt-1 font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Architectural Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2.5 font-semibold">
                        Key Architectural Highlights
                      </span>
                      <ul className="text-xs sm:text-sm text-slate-700 space-y-2 font-sans">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies */}
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Inline visual preview and action buttons for mobile screens */}
                  <div className="lg:hidden mt-8 pt-6 border-t border-slate-100">
                    <div className="w-full rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm mb-4">
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        className={`w-full ${project.id === 'digitalpause' ? 'max-h-[460px] object-contain p-2' : 'max-h-[320px] object-cover object-top'}`}
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedFallback) {
                            target.dataset.triedFallback = "true";
                            if (project.id === "ai-code-typer") target.src = "images/ai-code-typer.png";
                            else if (project.id === "smart-complaint-box") target.src = "images/smart-complaint.png";
                            else if (project.id === "whatsapp-clone") target.src = "images/vibehack-chat.png";
                            else if (project.id === "promptwise") target.src = "images/PromptWise.png";
                            else if (project.id === "digitalpause") target.src = "images/DigitalPause.jpg";
                          }
                        }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white font-medium text-xs font-mono shadow-sm"
                        >
                          <span>{project.demoLabel || "Live Platform"}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-700 border border-slate-200 text-xs font-mono font-medium"
                      >
                        <Github className="w-3.5 h-3.5 text-slate-600" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Sticky Visual Showcase Deck (Synchronized with Active Story) */}
          <div className="hidden lg:block lg:col-span-6 sticky top-24 pt-2 pb-8">
            <div className="flex flex-col p-6 rounded-2xl bg-white border border-slate-200 shadow-card">

              {/* Header: Project Name & Live Platform Indicator (Replaced 'Story Preview Deck') */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-base font-display font-bold text-slate-900">
                    {activeProject.title}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-medium">
                    &bull; {activeProject.category}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <span className="text-slate-900 font-bold">0{activeProjectIndex + 1}</span>
                  <span>/</span>
                  <span>0{projects.length}</span>
                </div>
              </div>

              {/* Prominent Visual Preview Frame (No Unwanted Blank Padding, Expanded High-Impact Display) */}
              <div className="relative my-4 flex items-center justify-center overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="w-full flex flex-col items-center justify-center"
                  >
                    {isMobileProject ? (
                      /* Mobile Phone Device Container matching DigitalPause.jpg exact 1080x2340 aspect ratio */
                      <div className="py-4 px-2 w-full flex items-center justify-center bg-slate-100/50">
                        <div
                          className="relative h-[480px] max-h-[500px] w-auto rounded-[24px] border-[3px] border-slate-300 bg-white shadow-xl overflow-hidden"
                          style={{ aspectRatio: '1080 / 2340' }}
                        >
                          <img
                            src={activeProject.image}
                            alt={`${activeProject.title} Native Android Screenshot`}
                            className="w-full h-full object-cover object-top block"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (!target.dataset.triedFallback) {
                                target.dataset.triedFallback = "true";
                                target.src = "images/DigitalPause.jpg";
                              }
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      /* Desktop Web Browser Frame (16:10 / 16:9 Dashboard) */
                      <div className="w-full flex flex-col bg-slate-100/70">
                        {/* Browser Window Control Header */}
                        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-500">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          <div className="px-3 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 truncate max-w-[280px]">
                            {activeProject.demoUrl?.replace(/^https?:\/\//, '') || `${activeProject.id}.naseem2917.dev`}
                          </div>
                          <span className="w-6" />
                        </div>
                        {/* Large High-Res Screenshot */}
                        <div className="w-full max-h-[440px] overflow-hidden bg-white">
                          <img
                            src={activeProject.image}
                            alt={`${activeProject.title} Interface Preview`}
                            className="w-full h-auto object-cover object-top"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (!target.dataset.triedFallback) {
                                target.dataset.triedFallback = "true";
                                if (activeProject.id === "ai-code-typer") target.src = "images/ai-code-typer.png";
                                else if (activeProject.id === "smart-complaint-box") target.src = "images/smart-complaint.png";
                                else if (activeProject.id === "whatsapp-clone") target.src = "images/vibehack-chat.png";
                                else if (activeProject.id === "promptwise") target.src = "images/PromptWise.png";
                              }
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Action Buttons Directly Below Image (Live Platform, Source Code, Deep Dive) */}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.demoUrl && (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs font-mono transition-colors shadow-sm"
                      >
                        {isMobileProject ? (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>{activeProject.demoLabel || "Download APK (v1.0)"}</span>
                          </>
                        ) : (
                          <>
                            <span>{activeProject.demoLabel || "Live Platform"}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </a>
                    )}

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-mono font-medium transition-colors shadow-subtle"
                    >
                      <Github className="w-3.5 h-3.5 text-slate-600" />
                      <span>Source Code</span>
                    </a>
                  </div>

                  <button
                    onClick={() => toggleExpand(activeProject.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                  >
                    <span>{isExpanded ? "Hide Architecture" : "Deep Dive"}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Expandable Architecture Details directly below the action buttons */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2 font-sans"
                  >
                    <div className="flex items-center gap-2 text-slate-900 font-mono font-semibold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Engineering Architecture &amp; Implementation</span>
                    </div>
                    {activeProject.id === "promptwise" && (
                      <p className="leading-relaxed text-slate-600">
                        PromptWise employs a 3-tier model failover chain on Cloudflare Workers edge: primary requests route to Gemini 3.5-Lite for instant analysis, auto-escalating to Gemini 3.6-Flash for structured parameter extraction, and Gemini 3.7-Flash for multi-stage synthesis. Client-side caching utilizes Workbox service workers to ensure educational guides remain accessible offline without network latency.
                      </p>
                    )}
                    {activeProject.id === "digitalpause" && (
                      <p className="leading-relaxed text-slate-600">
                        DigitalPause operates strictly on-device without declaration of `android.permission.INTERNET`. It inspects view hierarchies in foreground Android window events via AccessibilityService (`findAccessibilityNodeInfosByViewId`) to intercept YouTube Shorts &amp; Instagram Reels containers, executing an automated `GLOBAL_ACTION_BACK` debounced with a 3-second cooldown window to break compulsive loops without crash or flicker.
                      </p>
                    )}
                    {activeProject.id === "ai-code-typer" && (
                      <p className="leading-relaxed text-slate-600">
                        Dynamic programming exercises are generated on the fly with Gemini API and proxied via Cloudflare Workers to prevent browser API key exposure. Real-time typing telemetry captures keystroke intervals, net WPM, and character accuracy, visualizing performance curves via Recharts SVG components.
                      </p>
                    )}
                    {activeProject.id === "smart-complaint-box" && (
                      <p className="leading-relaxed text-slate-600">
                        Structured grievance workflow utilizing Cloud Firestore snapshot listeners for live ticket updates. Gemini API performs natural language semantic categorization, priority classification, and automated gibberish filtering before tickets enter administrative review queues.
                      </p>
                    )}
                    {activeProject.id === "whatsapp-clone" && (
                      <p className="leading-relaxed text-slate-600">
                        Built during a competitive 48-hour collegiate hackathon. Features individual and group message threads, real-time typing indicators via Firestore document listeners, Google OAuth authentication, and AI-assisted message generation.
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Story Step Progress Dots */}
                <div className="flex items-center gap-1.5 pt-1">
                  {projects.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => scrollToStory(i)}
                      className={`h-1.5 rounded-full transition-all ${activeProjectIndex === i
                          ? "w-8 bg-slate-900"
                          : "w-2 bg-slate-200 hover:bg-slate-400"
                        }`}
                      aria-label={`Jump to Story ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ScrollingFeatureShowcase;
