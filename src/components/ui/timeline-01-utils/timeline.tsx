"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export interface TimelineItemProps {
  title: string;
  description: string;
  date: string;
  badge?: string;
  image?: string;
  role?: string;
  organization?: string;
  className?: string;
}

export interface TimelineProps {
  items: TimelineItemProps[];
  className?: string;
}

const TimelineItem = ({
  title,
  description,
  date,
  badge,
  image,
  role,
  organization,
  index,
}: TimelineItemProps & { index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 items-center md:gap-0 gap-6 py-6 md:py-10">
      <div
        className={cn(
          "flex flex-col justify-center p-0 md:p-12 z-10",
          isEven ? "md:items-end md:text-right" : "md:order-2"
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className={cn("flex flex-col gap-3", isEven ? "md:items-end" : "items-start")}
        >
          <div className="space-y-1.5">
            <div className={cn("flex items-center gap-2", isEven ? "md:justify-end" : "justify-start")}>
              <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                {date}
              </span>
              {badge && (
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium">
                  {badge}
                </span>
              )}
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-slate-900">
              {title}
            </h3>
            {organization && (
              <p className="text-xs md:text-sm font-mono text-slate-500 font-medium">
                {organization}
              </p>
            )}
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-lg">
            {description}
          </p>
        </motion.div>
      </div>

      <div
        className={cn(
          "flex items-center justify-center p-0 md:p-12 z-10",
          isEven ? "md:order-2" : ""
        )}
      >
        {image ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="relative aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-card"
          >
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover rounded-xl"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="relative aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Milestone Proof
              </span>
              <span className="text-xs font-mono text-emerald-600 font-medium">Verified</span>
            </div>
            <div>
              <p className="text-xs font-mono text-slate-500 mb-1">{role || organization}</p>
              <h4 className="text-lg font-bold text-slate-900 font-display">{title}</h4>
            </div>
            <div className="pt-2 text-xs font-mono text-slate-400">
              GES Shri Bhausaheb Vartak College &bull; Univ. of Mumbai
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export const Timeline = ({ items, className }: TimelineProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const dotTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className={cn("relative md:px-0", className)}>
      {/* Base Vertical Track */}
      <div className="absolute md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 bg-slate-200" />
      
      {/* Active Scroll-Fill Track */}
      <div className="absolute md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2">
        <motion.div
          style={{ scaleY: smoothProgress, originY: 0 }}
          className="absolute inset-0 bg-slate-900 w-full"
        />
        <motion.div
          style={{ top: dotTop }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 h-4 w-4 rounded-full border-4 border-white bg-slate-900 shadow-md md:block hidden"
        />
      </div>

      <div className="flex flex-col md:px-0 px-4 md:py-0 py-4">
        {items.map((item, index) => (
          <TimelineItem key={index} {...item} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Timeline;

