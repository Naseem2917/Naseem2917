import React from 'react';
import { BookOpen, Award, CheckCircle, Network, ShieldCheck, Terminal, Users } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="portfolio-section bg-[#ffffff] border-b border-slate-200">
      <div className="portfolio-container">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5 text-slate-500" />
            <span>01 &bull; BACKGROUND &amp; ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 tracking-tight">
            Academic Foundation &amp; Technical Scope
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-2 font-sans">
            Rigorous computing curriculum at University of Mumbai paired with hands-on systems engineering, team hackathons, and edge AI development.
          </p>
        </div>

        {/* Structured Grid Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 cols): Academic Narrative & OJT Profile */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Bio Box */}
            <div className="editorial-card p-6 sm:p-8 bg-white border border-slate-200">
              <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900">Naseem Khan</h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">B.Sc. Information Technology &bull; Third Year (Semester V)</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-medium">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  OJT Applicant
                </span>
              </div>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                {portfolioData.about.summary}
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                Currently seeking an On-the-Job Training (OJT) or Software Engineering internship where I can apply my foundation in full-stack web engineering, Android system utilities, and cloud backends to production codebases.
              </p>

              {/* Verified College Name Box */}
              <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
                <BookOpen className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">Affiliated Institution</span>
                  <span className="text-sm font-semibold text-slate-900 block mt-0.5">
                    Gokhale Education Society's Shri Bhausaheb Vartak College
                  </span>
                  <span className="text-xs text-slate-500 block mt-0.5">University of Mumbai &bull; Expected Graduation 2027</span>
                </div>
              </div>
            </div>

            {/* Areas of Interest Cards */}
            <div className="editorial-card p-6 bg-white border border-slate-200">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2 font-semibold">
                <Network className="w-4 h-4 text-slate-600" />
                <span>Primary Technical Focus Areas</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {portfolioData.personal.areasOfInterest.map((area) => (
                  <div
                    key={area}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (5 cols): Verified Milestones & Curriculum Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Academic Score Card */}
            <div className="editorial-card p-6 bg-white border border-slate-200">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-2 font-semibold">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Academic Excellence
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                  Grade 'O' (Outstanding)
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline justify-between pb-3 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Semester V SGPI (Rank 2)</span>
                  <span className="text-2xl font-bold font-display text-slate-900">9.55 <span className="text-xs font-normal text-slate-400">/ 10</span></span>
                </div>
                <div className="flex items-baseline justify-between pb-3 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Cumulative CGPA (Sem 1–4)</span>
                  <span className="text-xl font-bold font-display text-slate-900">9.06 <span className="text-xs font-normal text-slate-400">/ 10</span></span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-600">Current Academic Standing</span>
                  <span className="text-sm font-mono text-slate-800 font-medium">Semester V Completed (Grade 'O')</span>
                </div>
              </div>
            </div>

            {/* Core Computer Science Curriculum */}
            <div className="editorial-card p-6 bg-white border border-slate-200">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4 text-slate-600" />
                <span>Core IT &amp; Engineering Subjects</span>
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                Completed university curriculum coursework:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Computer Networks",
                  "Operating Systems",
                  "DBMS & SQL",
                  "Data Structures",
                  "Software Engineering",
                  "Core Java",
                  "Python Programming",
                  "C / C++",
                  "Web Designing"
                ].map((course) => (
                  <span
                    key={course}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Leadership Record */}
            <div className="editorial-card p-6 bg-white border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-slate-900 uppercase font-bold flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-700" />
                  Leadership Record
                </span>
                <span className="text-[11px] font-mono text-slate-400">2025–2026</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5 mt-2">
                <li className="flex items-start gap-2">
                  <span className="text-slate-900 font-bold">&bull;</span>
                  <span><strong>Hackathon Team Lead</strong>: Led 3-member developer team building real-time collaboration web app at Vivek College of Commerce (Vibe Hackathon).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-900 font-bold">&bull;</span>
                  <span><strong>Fest Co-coordinator</strong>: Managed 3-round college IT Quiz for 40 participants at 'Tech Today 2026'.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
