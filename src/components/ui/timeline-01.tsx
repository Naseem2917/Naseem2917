"use client";

import Timeline, { TimelineItemProps } from "@/components/ui/timeline-01-utils/timeline";
import { Badge } from "@/components/ui/badge";

export interface TimelineBlock01Props {
  badgeText?: string;
  title?: string;
  description?: string;
  items?: TimelineItemProps[];
}

const defaultTimelineData: TimelineItemProps[] = [
  {
    title: "B.Sc. Information Technology",
    organization: "GES Shri Bhausaheb Vartak College (University of Mumbai)",
    description:
      "Third Year (Semester V). Maintained a 9.06 Cumulative CGPA (Grade O) with 9.27 SGPA in Semester IV. Rigorous coursework in Computer Networks, Operating Systems, DBMS, Software Engineering, DSA, Java, and Python.",
    date: "2024 - 2027",
    badge: "9.06 CGPA (Grade O)",
  },
  {
    title: "Hackathon Team Leader",
    organization: "Vibe Hackathon — Vivek College of Commerce",
    description:
      "Led a 3-member developer team under high-pressure 48-hour conditions. Architected full-stack React frontend, Cloud Firestore real-time data sync, and Gemini AI integration for a team collaboration platform.",
    date: "DEC 2025",
    badge: "Team Lead",
  },
  {
    title: "IT Quiz Co-coordinator",
    organization: "Tech Today 2026 (Annual College Fest)",
    description:
      "Co-coordinated a 3-round technical IT quiz competition for 40 collegiate participants. Designed question sets across networking, computer architecture, and algorithms, and supervised tournament round scoring.",
    date: "2025 - 2026",
    badge: "Technical Lead",
  },
];

export const TimelineBlock01 = ({
  badgeText = "Timeline & Milestones",
  title = "Academic Journey & Leadership Record",
  description = "Formal university coursework, competitive hackathon team leadership, and collegiate technical festival management.",
  items = defaultTimelineData,
}: TimelineBlock01Props) => {
  return (
    <section id="experience" className="overflow-hidden bg-[#f8fafc] border-b border-slate-200 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="border-x border-b border-slate-200 bg-white/70 backdrop-blur-sm px-6 py-10 md:px-10 md:py-14 lg:px-16 lg:py-16 rounded-t-2xl shadow-subtle">
          <div className="max-w-2xl space-y-3">
            <Badge
              variant="outline"
              className="rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider bg-slate-100 border-slate-200 text-slate-700"
            >
              {badgeText}
            </Badge>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-900">
                {title}
              </h2>
              <p className="md:text-base text-sm text-slate-600 leading-relaxed font-sans">
                {description}
              </p>
            </div>
          </div>
        </div>
        <div className="md:border-x border-r border-slate-200 bg-white/40">
          <Timeline items={items} />
        </div>
        <div className="border-x border-t border-slate-200 h-12 md:h-20 bg-white/60 rounded-b-2xl" />
      </div>
    </section>
  );
};

export default TimelineBlock01;

