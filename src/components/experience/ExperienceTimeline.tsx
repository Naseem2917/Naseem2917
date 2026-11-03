import React from 'react';
import TimelineBlock01 from '@/components/ui/timeline-01';
import { portfolioData } from '../../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const items = portfolioData.experience_and_education.map((item) => ({
    title: item.role,
    organization: item.organization,
    description: item.description,
    date: item.period,
    badge: item.badge,
    role: item.type === 'education' ? 'Degree Program' : 'Collegiate Leadership',
  }));

  return (
    <TimelineBlock01
      badgeText="04 • Education & Leadership Track"
      title="Academic Journey & Leadership Record"
      description="Formal university coursework, competitive hackathon team leadership, and collegiate technical festival administration."
      items={items}
    />
  );
};

export default ExperienceTimeline;
