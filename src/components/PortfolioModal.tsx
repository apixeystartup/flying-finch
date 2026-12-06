import { useEffect, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioModalProps {
  selectedProject: PortfolioProject | null;
  showArchive: boolean;
  onSelectProject: (project: PortfolioProject | null) => void;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

const CATEGORIES: Array<'All' | PortfolioCategory> = [
  'All',
  'Feature Film',
  'World Building',
  'Visual Effects',
];

export function PortfolioModal({
  selectedProject,
  showArchive,
  onSelectProject,
  onClose,
  onInquire,
}: PortfolioModalProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | PortfolioCategory>('All');

  useEffect(() => {
    if (!selectedProject && !showArchive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, showArchive, onClose]);

  if (!selectedProject && !showArchive) return null;

  const filteredProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container border border-outline-variant rounded max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 sticky top-0 bg-surface-container z-10">
          <div className="flex items-center gap-3 min-w-0">
            {selectedProject && showArchive && (
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-on-surface uppercase whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>All works</span>
              </button>
            )}
            <h3 id="portfolio-modal-title" className="font-headline text-title-md text-on-surface truncate">
              {selectedProject ? selectedProject.title : 'Selected Works Archive'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close portfolio viewer"
            className="w-9 h-9 shrink-0 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Single Project Case Study View */}
        {selectedProject ? (
          <div className="flex flex-col">
            <div className="relative aspect-video bg-surface overflow-hidden">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackLabel={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-label text-label-sm text-on-surface/80 uppercase">
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.client}</span>
                  </div>
                  <h4 className="mt-1 font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                    {selectedProject.title}
                  </h4>
                </div>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Shots Delivered
                  </span>
                  <p className="mt-1.5 font-body text-body-md text-on-surface tabular-nums">
                    {selectedProject.shotsDelivered}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Master Format
                  </span>
                  <p className="mt-1.5 font-body text-body-md text-on-surface">
                    {selectedProject.resolution}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Disciplines
                  </span>
                  <p className="mt-1.5 font-body text-body-md text-on-surface">
                    {selectedProject.disciplines.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-2">
                    Project Brief
                  </span>
                  <p className="font-body text-body-md text-on-surface leading-relaxed">
                    {selectedProject.synopsis}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-2">
                    Pipeline Execution
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {selectedProject.breakdownNotes}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {PORTFOLIO_PROJECTS.map((project, idx) => {
                    const isCurrent = project.id === selectedProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className={`px-3 py-1.5 font-label text-label-sm tabular-nums border transition-colors duration-state-change whitespace-nowrap ${
                          isCurrent
                            ? 'border-on-surface text-on-surface bg-surface'
                            : 'border-outline-variant text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onInquire(`Similar scope to "${selectedProject.title}" (${selectedProject.category})`);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 border border-on-surface/60 bg-primary text-on-primary px-5 py-3 font-label text-label-sm uppercase hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <span>Request similar scope</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    north_east
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Archive Grid View */
          <div className="p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
                {CATEGORIES.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(category)}
                      className={`px-3.5 py-2 font-label text-label-sm uppercase border transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                        isActive
                          ? 'border-on-surface bg-primary text-on-primary'
                          : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative text-left h-72 rounded-lg overflow-hidden group border border-outline-variant/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover transition-transform duration-media-hover group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between text-on-surface">
                    <div>
                      <div className="flex items-center gap-1.5 font-label text-label-sm text-on-surface/80 uppercase">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h4 className="mt-1 font-headline text-headline-sm text-on-surface">
                        {project.title}
                      </h4>
                    </div>
                    <span
                      className="material-symbols-outlined text-body-lg transition-transform duration-state-change group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
