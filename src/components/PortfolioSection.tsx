import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectArtwork } from './ProjectVisuals';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <h1 className="text-3xl sm:text-5xl font-black text-[#050505] dark:text-white tracking-tight drop-shadow-[0_2px_14px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
            Projects &amp; Work
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 items-start">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.05, 0.25),
                ease: 'easeOut',
              }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="w-full flex flex-col items-stretch text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
              >
                <div className="w-full aspect-[16/10] overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
                  <ProjectArtwork
                    artworkKey={project.artworkKey}
                    title={project.title}
                    customImageUrl={project.customImageUrl}
                  />
                </div>

                <div className="pt-4 w-full flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <h2 className="text-lg font-black text-[#050505] dark:text-white tracking-tight drop-shadow-[0_2px_10px_rgba(241,240,236,0.95)] dark:drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] truncate">
                      {project.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-neutral-800 dark:text-neutral-200 line-clamp-2 min-h-[2.5em] drop-shadow-[0_1px_6px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                      {project.summary}
                    </p>
                  </div>

                  <ArrowUpRight className="w-4 h-4 mt-1 text-[#050505] dark:text-white opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
