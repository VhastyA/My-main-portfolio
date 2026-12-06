import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectArtwork } from './ProjectVisuals';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F5F5F4] dark:bg-[#0B0B0B] border border-black/15 dark:border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#F5F5F4]/95 dark:bg-[#0B0B0B]/95 border-b border-black/10 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="font-bold text-[#0B0A09] dark:text-white">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#141414] text-[#0B0A09] dark:text-white hover:opacity-80 transition-opacity"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full">
          <ProjectArtwork
            artworkKey={project.artworkKey}
            title={project.title}
            customImageUrl={project.customImageUrl}
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2
                id="project-modal-title"
                className="text-2xl font-bold text-[#0B0A09] dark:text-white"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {project.role}
              </p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B0A09] dark:bg-white text-white dark:text-[#050505] text-xs font-bold hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>View Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            {project.summary}
          </p>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 pt-3 border-t border-black/10 dark:border-white/10">
            {project.deliverables.join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
};
