'use client';

import { useCallback, useEffect, useRef, useState, ViewTransition } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import LitCard from '@/components/LitCard';
import ProjectVisual from '@/components/ProjectVisual';
import TechBadge from '@/components/TechBadge';
import { projects } from '@/data/projects';

const usesTech = (project, tech) => project.stack.includes(tech) || project.fullStack.includes(tech);

function ProjectCard({ project, state, activeTech, onTechSelect }) {
  const detailHref = `/projects/${project.slug}`;

  return (
    <LitCard
      id={`projet-${project.slug}`}
      data-state={state}
      className="overflow-hidden group"
    >
      {/* Visuel : s'agrandit vers la page détail */}
      <ViewTransition name={`visuel-${project.slug}`} share="visuel" default="none">
        <Link
          href={detailHref}
          tabIndex={-1}
          aria-hidden="true"
          data-visuel
          className="relative block aspect-video overflow-hidden bg-gray-950"
        >
          <ProjectVisual project={project} className="transition-transform duration-500 group-hover:scale-104" />
        </Link>
      </ViewTransition>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-3">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((tech) => (
            <TechBadge key={tech} tech={tech} active={activeTech === tech} onSelect={onTechSelect} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
          <Link
            href={detailHref}
            aria-label={`Voir le détail de ${project.title}`}
            className="group/detail flex-1 btn-primary text-center text-base font-bold !inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[44px]"
          >
            Voir le détail
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/detail:translate-x-0.5 group-hover/detail:-translate-y-0.5" strokeWidth={2.5} />
          </Link>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} sur GitHub`}
            className="group/github flex-1 px-5 py-3 border border-gray-400 text-gray-300 font-bold rounded-lg hover:border-accent hover:text-accent transition-colors duration-300 text-base inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[44px]"
          >
            GitHub
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/github:translate-x-0.5 group-hover/github:-translate-y-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </LitCard>
  );
}

// Pastille « Voir » qui suit la souris au-dessus des visuels
function useCursorPill() {
  const pillRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const handlePointerMove = useCallback((e) => {
    const over = e.pointerType === 'mouse' && Boolean(e.target.closest('[data-visuel]'));
    setVisible(over);
    if (over) pillRef.current.style.translate = `${e.clientX}px ${e.clientY}px`;
  }, []);
  const hide = useCallback(() => setVisible(false), []);

  useEffect(() => {
    window.addEventListener('scroll', hide, { passive: true });
    return () => window.removeEventListener('scroll', hide);
  }, [hide]);

  return { pillRef, visible, handlePointerMove, hide };
}

/**
 * techFilter : { tech } ou null. Un nouvel objet à chaque sélection relance le défilement
 * vers les projets, même si la techno est identique.
 */
export default function Projects({ techFilter = null, onTechFilterChange }) {
  const { pillRef, visible, handlePointerMove, hide } = useCursorPill();
  const activeTech = techFilter?.tech ?? null;
  const matches = activeTech ? projects.filter((project) => usesTech(project, activeTech)) : [];
  const isFiltering = matches.length > 0;

  const selectTech = (tech) => onTechFilterChange({ tech });
  const clearFilter = useCallback(() => onTechFilterChange?.(null), [onTechFilterChange]);

  useEffect(() => {
    if (!techFilter) return undefined;

    const first = projects.find((project) => usesTech(project, techFilter.tech));
    if (first) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(`projet-${first.slug}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    // Sans projet correspondant, le message disparaît seul
    const timer = first ? null : setTimeout(clearFilter, 2800);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') clearFilter();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [techFilter, clearFilter]);

  return (
    <section id="projects" className="py-16 md:py-24 px-6 bg-[#05050f]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">
            Une sélection de mes projets{' '}
            <span className="accent-text">récents</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" onPointerMove={handlePointerMove} onPointerLeave={hide}>
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              state={isFiltering ? (matches.includes(project) ? 'on' : 'off') : undefined}
              activeTech={activeTech}
              onTechSelect={onTechFilterChange ? selectTech : undefined}
            />
          ))}
        </div>
      </div>

      <div
        ref={pillRef}
        aria-hidden="true"
        className={`fixed left-0 top-0 z-40 w-[84px] h-[84px] -ml-[42px] -mt-[42px] grid place-items-center rounded-full bg-[#05050f] border-2 border-white text-white font-bold pointer-events-none transition-[scale] duration-300 ${visible ? 'scale-100' : 'scale-0'}`}
      >
        Voir
      </div>

      <div role="status" className="fixed z-40 inset-x-4 bottom-6 flex justify-center pointer-events-none">
        {activeTech && (
          <div className="animate-toast pointer-events-auto flex items-center gap-4 min-h-[60px] py-2.5 pl-5 pr-3 rounded-xl bg-white text-[#05050f] font-semibold">
            {isFiltering ? (
              <>
                <span>{matches.length} projet{matches.length > 1 ? 's' : ''} avec {activeTech}</span>
                <button
                  type="button"
                  onClick={clearFilter}
                  className="shrink-0 min-h-10 px-3.5 py-1.5 rounded-lg bg-btn text-white font-bold cursor-pointer hover:bg-deep transition-colors duration-200"
                >
                  Tout afficher
                </button>
              </>
            ) : (
              <span className="pr-2">{activeTech} : pas encore de projet affiché ici.</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
