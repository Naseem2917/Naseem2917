import React, { useState } from 'react';
import { Terminal, Mail, Phone, MapPin, Check, Copy, Github, Linkedin, ExternalLink, FileText, Download, Eye, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioData.personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="portfolio-section bg-[#ffffff] border-b border-slate-200">
      <div className="portfolio-container">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5 text-slate-500" />
            <span>05 &bull; DIRECT CONTACT &amp; PROFILES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 tracking-tight">
            Connect &amp; Opportunities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mt-2 font-sans">
            Available for full-time software developer roles, On-the-Job Training (OJT), and collaborative technical projects.
          </p>
        </div>

        {/* Contact Hub Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Email Card */}
          <div className="editorial-card p-6 bg-white border border-slate-200 flex flex-col justify-between shadow-card">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-slate-100 text-slate-800">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono flex items-center gap-1.5 transition-colors active:scale-95"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1 font-semibold">Electronic Mail</span>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors block break-all font-sans"
              >
                {portfolioData.personal.email}
              </a>
            </div>
            <div className="pt-4 mt-6 border-t border-slate-100">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 hover:underline font-medium"
              >
                <span>Compose Mail Client</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="editorial-card p-6 bg-white border border-slate-200 flex flex-col justify-between shadow-card">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-slate-100 text-slate-800">
                  <Phone className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono flex items-center gap-1.5 transition-colors active:scale-95"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1 font-semibold">Voice / Mobile</span>
              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, '')}`}
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-emerald-600 transition-colors block font-sans"
              >
                {portfolioData.personal.phone}
              </a>
            </div>
            <div className="pt-4 mt-6 border-t border-slate-100">
              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 hover:underline font-medium"
              >
                <span>Direct Dial Call</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Location & Timezone Card */}
          <div className="editorial-card p-6 bg-white border border-slate-200 flex flex-col justify-between md:col-span-2 lg:col-span-1 shadow-card">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-slate-100 text-slate-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                  IST (UTC+5:30)
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1 font-semibold">Geographic Base</span>
              <p className="text-base sm:text-lg font-bold text-slate-900 font-sans">
                {portfolioData.personal.location}
              </p>
            </div>
            <div className="pt-4 mt-6 border-t border-slate-100">
              <span className="text-xs font-mono text-slate-500">
                Open to on-site in Mumbai &bull; Remote globally
              </span>
            </div>
          </div>

        </div>

        {/* Professional Profiles & Direct Resume Bar */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="editorial-card p-4 bg-white border border-slate-200 hover:border-slate-300 flex items-center justify-between group transition-colors shadow-subtle"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-100 text-slate-800">
                <Github className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">GitHub Profile</span>
                <span className="text-[11px] font-mono text-slate-500">@Naseem2917</span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </a>

          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="editorial-card p-4 bg-white border border-slate-200 hover:border-slate-300 flex items-center justify-between group transition-colors shadow-subtle"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">LinkedIn Profile</span>
                <span className="text-[11px] font-mono text-slate-500">/in/naseem2917</span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors" />
          </a>

          {/* Resume Interactive Hub */}
          <div className="editorial-card p-4 bg-white border border-slate-200 hover:border-emerald-300 flex items-center justify-between group transition-colors shadow-subtle">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Applicant Resume</span>
                <span className="text-[11px] font-mono text-emerald-700 font-medium">Verified Credentials</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsResumeModalOpen(true)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs transition-colors"
                title="Preview Resume"
              >
                <Eye className="w-4 h-4" />
              </button>
              <a
                href="./Naseem_Khan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Naseem_Khan_Resume.pdf"
                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs transition-colors"
                title="Download Resume (.PDF)"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Modal: Quick View Formatted Resume */}
        {isResumeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-3xl max-h-[85vh] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
              
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-display font-bold text-slate-900">Naseem Khan — Official Resume</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                    9.06 CGPA
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="./Naseem_Khan_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Naseem_Khan_Resume.pdf"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download (.PDF)</span>
                  </a>
                  <button
                    onClick={() => setIsResumeModalOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body / Resume Preview */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 font-sans leading-relaxed">
                
                {/* Header Information */}
                <div className="border-b border-slate-200 pb-5 text-center sm:text-left">
                  <h3 className="text-2xl font-bold font-display text-slate-900">NASEEM AHMAD SHAMIULLA KHAN</h3>
                  <p className="text-xs font-mono text-slate-600 mt-1">B.Sc. IT Student | OJT Applicant</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 mt-2 font-mono">
                    <span>Mumbai, Maharashtra</span>
                    <span>&bull;</span>
                    <span>+91 8169045425</span>
                    <span>&bull;</span>
                    <a href="mailto:Khannaseem1704@gmail.com" className="text-blue-600 hover:underline">Khannaseem1704@gmail.com</a>
                    <span>&bull;</span>
                    <a href="https://github.com/Naseem2917" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">github.com/Naseem2917</a>
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Summary</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Third-year Bachelor of Science in Information Technology student at the University of Mumbai with a CGPA of 9.06/10. Academic foundation in programming, databases, operating systems and computer networks, with project exposure to web and Android application development. Interested in IT Infrastructure, Networking, Cybersecurity, and Software Development.
                  </p>
                </div>

                {/* Education */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Education</h4>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                      <strong className="text-slate-900">Bachelor of Science in Information Technology (B.Sc. IT)</strong>
                      <span className="font-mono text-slate-600 font-medium">Expected Graduation: 2027</span>
                    </div>
                    <p className="text-xs text-slate-600">Gokhale Education Society's Shri Bhausaheb Vartak College, Mumbai (University of Mumbai)</p>
                    <p className="text-xs text-emerald-700 font-mono font-medium">CGPA 9.06 / 10 | Semester IV SGPA 9.27 / 10 | Third Year (Semester V)</p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      <strong>Coursework:</strong> Computer Networks, Operating Systems, DBMS &amp; SQL, Software Engineering, Data Structures, Core Java, Python Programming, Web Designing.
                    </p>
                  </div>
                </div>

                {/* Technical Skills */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Technical Skills</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-mono text-slate-900 font-semibold block mb-0.5">Languages &amp; Core</span>
                      <span>C, C++, Python, Java, C#, SQL</span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-mono text-slate-900 font-semibold block mb-0.5">Web Technologies</span>
                      <span>React 18/19, TypeScript, JavaScript, Tailwind CSS, PWA</span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-mono text-slate-900 font-semibold block mb-0.5">Databases &amp; Cloud</span>
                      <span>MySQL, MongoDB, Cloud Firestore, Firebase Auth, Cloudflare Workers</span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-mono text-slate-900 font-semibold block mb-0.5">Android &amp; Tooling</span>
                      <span>Kotlin 2.0, Jetpack Compose, Material 3, Android Studio, Git, Gemini API</span>
                    </div>
                  </div>
                </div>

                {/* Shipped Projects */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Verified Projects</h4>
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-xs">
                        <strong className="text-slate-900">PromptWise — AI Literacy &amp; Prompt Workbench</strong>
                        <span className="font-mono text-blue-700 font-medium">Live PWA</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">React 19, TypeScript, Tailwind CSS, Cloudflare Workers, Google Gemini API, PWA</p>
                      <p className="text-xs text-slate-600 mt-1">
                        Academic Community Engagement Project (CEP) with 6-parameter diagnostic score, multi-model failover, and offline caching.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-xs">
                        <strong className="text-slate-900">DigitalPause — Mindful Screen Time Companion</strong>
                        <span className="font-mono text-emerald-700 font-medium">Android APK</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Kotlin 2.0, Jetpack Compose, Material 3, AccessibilityService, UsageStatsManager</p>
                      <p className="text-xs text-slate-600 mt-1">
                        100% offline Android app with zero internet permissions. Detects YouTube Shorts and Instagram Reels to break doomscrolling loops.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between text-xs">
                        <strong className="text-slate-900">AI Code Typer &amp; WhatsApp Clone</strong>
                        <span className="font-mono text-slate-700 font-medium">Web Applications</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        AI-assisted typing practice with WPM analytics; team hackathon real-time messaging application (lead of 3-member team).
                      </p>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Leadership &amp; Activities</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-900 font-bold">&bull;</span>
                      <span><strong>IT Quiz Co-coordinator, Tech Today 2026:</strong> Co-coordinated 3-round college IT quiz with 40 participants.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-900 font-bold">&bull;</span>
                      <span><strong>Vibe Hackathon Team Leader:</strong> Led 3-member team at Vivek College of Commerce in 48-hour competitive hackathon.</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Naseem_Khan_Resume.pdf</span>
                <button
                  onClick={() => setIsResumeModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors"
                >
                  Close Preview
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
