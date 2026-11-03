import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { ScrollingFeatureShowcase } from '@/components/ui/interactive-scrolling-story-component';

export const Projects: React.FC = () => {
  return (
    <ScrollingFeatureShowcase
      projects={portfolioData.projects}
      title="Featured Engineering Work"
      subtitle="Interactive scroll stories showcasing production applications spanning serverless AI web tools, native offline Android systems, and real-time platforms."
      badge="02 • VERIFIED SOFTWARE STORIES"
    />
  );
};

export default Projects;
