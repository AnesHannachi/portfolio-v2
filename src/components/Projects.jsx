'use client';

import { useEffect, useRef, useState, ViewTransition } from 'react';
import Link from 'next/link';
import CursorPill from '@/components/CursorPill';
import ProjectSearch from '@/components/ProjectSearch';
import ProjectVisual from '@/components/ProjectVisual';
import TechBadge from '@/components/TechBadge';
import { projects, projectsView, searchProjects } from '@/data/projects';

const TURN_DURATION = 620; // même durée que .binder-leaf dans globals.css
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const pageClass = 'flex flex-col overflow-hidden bg-paper text-paper-ink';
const leftClass = `${pageClass} px-4 pt-5 pb-6 sm:px-5 lg:py-[1.625rem] lg:pl-[1.625rem] lg:pr-10 lg:rounded-l-[0.625rem]`;
const rightClass = `${pageClass} px-4 pt-7 pb-5 sm:px-5 border-t lg:border-t-0 lg:border-l border-paper-line rounded-b-lg lg:rounded-none lg:pt-[1.875rem] lg:pb-6 lg:pl-[2.875rem] lg:pr-7`;

function LeftPage({ project, isCopy = false }) {
  if (!project) return <div className={`${leftClass} max-lg:hidden`} />;

  const visual = (
    <Link
      href={`/projects/${project.slug}`}
      tabIndex={-1}
      aria-hidden="true"
      data-visuel
      className="relative block shrink-0 aspect-video overflow-hidden rounded-lg border border-paper-line"
    >
      <ProjectVisual project={project} />
    </Link>
  );

  return (
    <div className={leftClass}>
      {isCopy ? visual : (
        <ViewTransition key={project.slug} name={`visuel-${project.slug}`} share="visuel" default="none">{visual}</ViewTransition>
      )}
      <h3 className="mt-[1.125rem] lg:mt-[1.375rem] text-[1.35rem] lg:text-[1.65rem] leading-tight lining-nums">{project.title}</h3>
      <p className="mt-1.5 font-semibold text-paper-muted">{project.category}</p>
    </div>
  );
}

function RightPage({ project, position, total, onStep, onTechSelect, onClear }) {
  if (!project) {
    return (
      <div className={`${rightClass} items-start justify-center min-h-[16.25rem]`}>
        <h3 className="text-[1.35rem] lg:text-[1.65rem] leading-tight">Aucun projet trouvé</h3>
        <p className="mt-2 text-paper-body">Essayez un autre nom ou une autre techno.</p>
        <button type="button" onClick={onClear} className="mt-4 min-h-[2.875rem] px-5 py-2 rounded-lg bg-btn text-white font-bold cursor-pointer transition-colors duration-200 hover:bg-deep">
          Effacer la recherche
        </button>
      </div>
    );
  }

  const actionClass = 'flex-1 lg:max-xl:flex-auto flex items-center justify-center min-h-12 px-3 lg:max-xl:px-1 lg:max-xl:text-sm rounded-lg font-bold whitespace-nowrap transition-colors duration-200';
  const stepClass = 'min-h-11 px-2.5 rounded-[7px] font-bold text-paper-ink cursor-pointer enabled:hover:bg-paper-hover disabled:opacity-35 disabled:cursor-default';

  return (
    <div className={rightClass}>
      <h4 className="mb-1.5 text-[0.9375rem] font-sans!">Le projet</h4>
      <p className="mb-6 text-paper-body leading-[1.6]">{project.description}</p>
      {project.stack.length > 0 && (
        <>
          <h4 className="mb-1.5 text-[0.9375rem] font-sans!">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => <TechBadge key={tech} tech={tech} solid onSelect={onTechSelect} />)}
          </div>
        </>
      )}
      <div className="flex flex-wrap gap-3 lg:max-xl:gap-2 mt-6 lg:mt-auto">
        <Link href={`/projects/${project.slug}`} aria-label={`Voir le détail de ${project.title}`} className={`${actionClass} bg-btn text-white hover:bg-deep`}>
          Voir le détail
        </Link>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Voir le site de ${project.title}`} className={`${actionClass} border-2 border-deep text-deep hover:bg-deep hover:text-white`}>
            Voir le site
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} sur GitHub`} className={`${actionClass} border-2 border-paper-edge hover:border-deep hover:text-deep`}>
            GitHub
          </a>
        )}
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-paper-line text-[0.9375rem] font-semibold text-paper-muted">
        <button type="button" onClick={() => onStep(-1)} disabled={total < 2} className={stepClass}>Précédent</button>
        <span>{position} sur {total}</span>
        <button type="button" onClick={() => onStep(1)} disabled={total < 2} className={stepClass}>Suivant</button>
      </div>
    </div>
  );
}

/**
 * Classeur des projets : un onglet par projet, une recherche et des pages qui se tournent.
 * techFilter : { tech } ou null. Un nouvel objet à chaque sélection (À propos, Compétences)
 * remplit la recherche et ramène au classeur.
 */
export default function Projects({ techFilter = null }) {
  // projectsView garde l'onglet et la recherche quand on revient d'une page détail
  const [query, setQuery] = useState(projectsView.query);
  const [openSlug, setOpenSlug] = useState(projectsView.open ?? projects[0].slug);
  // Page en train de tourner, sur grand écran : { id, from, position, total, direction }
  const [turn, setTurn] = useState(null);
  const inputRef = useRef(null);
  const tabsRef = useRef(null);
  const binderRef = useRef(null);
  const pagesRef = useRef(null);

  const hits = searchProjects(query);
  const current = hits.find((project) => project.slug === openSlug) ?? hits[0] ?? null;
  const position = hits.indexOf(current) + 1;

  const animate = (direction) => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setTurn({ id: Date.now(), from: current, position, total: hits.length, direction });
      return;
    }
    // Petit écran : les pages sont empilées, un simple glissement suffit
    pagesRef.current.animate(
      [{ transform: `translateX(${direction * 28}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 260, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
  };

  const openProject = (slug, direction) => {
    if (slug === current?.slug) return;
    animate(direction);
    setOpenSlug(slug);
  };

  const step = (direction) => openProject(hits[(position - 1 + direction + hits.length) % hits.length].slug, direction);

  const changeQuery = (nextQuery) => {
    const nextHits = searchProjects(nextQuery);
    const next = nextHits.find((project) => project.slug === current?.slug) ?? nextHits[0] ?? null;
    if (next !== current) animate(1);
    if (next) setOpenSlug(next.slug);
    setQuery(nextQuery);
  };

  const clearSearch = () => {
    changeQuery('');
    inputRef.current.focus();
  };

  useEffect(() => {
    if (!turn) return undefined;
    const timer = setTimeout(() => setTurn(null), TURN_DURATION);
    return () => clearTimeout(timer);
  }, [turn]);

  useEffect(() => {
    projectsView.query = query;
    projectsView.open = openSlug;
  }, [query, openSlug]);

  // Lien direct /#projet-<slug> : ouvre le bon onglet
  useEffect(() => {
    const slug = window.location.hash.match(/^#projet-(.+)$/)?.[1];
    if (!slug || slug === projectsView.open || !projects.some((project) => project.slug === slug)) return;
    setQuery('');
    setOpenSlug(slug);
    binderRef.current.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!techFilter) return;
    changeQuery(techFilter.tech);
    document.getElementById('projects').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [techFilter]);

  // Garde l'onglet ouvert visible dans la rangée d'onglets, sans bouger la page
  useEffect(() => {
    const tabs = tabsRef.current;
    const tab = tabs.querySelector('[aria-current=true]');
    if (!tab) return;
    tabs.scrollTo({ left: tab.offsetLeft - 20, top: tab.offsetTop - 120, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [current]);

  const handleTabKeyDown = (e) => {
    const direction = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!direction || hits.length < 2) return;
    e.preventDefault();
    step(direction);
    const tabs = [...tabsRef.current.children];
    tabs[(position - 1 + direction + tabs.length) % tabs.length].focus({ preventScroll: true });
  };

  const isForward = turn?.direction > 0;
  const rightProps = { onStep: step, onTechSelect: changeQuery, onClear: clearSearch };
  const currentRight = <RightPage project={current} position={position} total={hits.length} {...rightProps} />;
  const oldRight = turn && <RightPage project={turn.from} position={turn.position} total={turn.total} {...rightProps} />;
  const oldLeft = turn && <LeftPage project={turn.from} isCopy />;

  return (
    <section id="projects" className="section-y bg-page">
      <div className="wrap">
        <h2 className="mb-8 title-section font-bold">
          Une sélection de mes projets{' '}
          <span className="accent-text">récents</span>
        </h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5 mb-[1.625rem]">
          <ProjectSearch query={query} onChange={changeQuery} count={hits.length} inputRef={inputRef} />
          <Link
            href={query.trim() && hits.length ? `/projects?q=${encodeURIComponent(query.trim())}` : '/projects'}
            className="w-full md:w-auto md:ml-auto inline-flex items-center justify-center min-h-[3.25rem] px-6 py-2 rounded-lg bg-btn text-white font-bold transition-colors duration-200 hover:bg-deep"
          >
            {query.trim() && hits.length
              ? hits.length > 1 ? `Voir les ${hits.length} résultats` : 'Voir le résultat'
              : 'Voir tous les projets'}
          </Link>
        </div>

        <div
          ref={binderRef}
          id={current ? `projet-${current.slug}` : undefined}
          className="flex flex-col-reverse lg:grid lg:grid-cols-[minmax(0,1fr)_clamp(13rem,19%,14rem)]"
          onClickCapture={(e) => { if (e.target.closest('a')) projectsView.from = '/'; }}
        >
          <div className="p-3 lg:p-4 bg-deep rounded-b-[1.125rem] lg:rounded-r-none lg:rounded-l-[1.25rem]">
            <div
              ref={pagesRef}
              className="relative lg:grid lg:grid-cols-2 lg:min-h-[29.375rem] lg:perspective-[2400px]"
            >
              <LeftPage project={current} />
              {currentRight}

              {/* La feuille tourne autour des anneaux : ancienne page au recto, nouvelle au verso */}
              {turn && (
                <div key={turn.id} inert aria-hidden="true" className="contents">
                  <div className={`absolute z-1 inset-y-0 w-1/2 grid ${isForward ? 'left-0' : 'right-0'}`}>
                    {isForward ? oldLeft : oldRight}
                  </div>
                  <div className={`binder-leaf absolute z-2 inset-y-0 w-1/2 transform-3d ${isForward ? 'left-1/2 origin-left' : 'left-0 origin-right'}`} style={{ '--turn': isForward ? '-180deg' : '180deg' }}>
                    <div className="absolute inset-0 grid backface-hidden">{isForward ? oldRight : oldLeft}</div>
                    <div className="absolute inset-0 grid backface-hidden rotate-y-180">
                      {isForward ? <LeftPage project={current} isCopy /> : currentRight}
                    </div>
                  </div>
                </div>
              )}

              <div aria-hidden="true" className="hidden lg:flex absolute z-3 inset-y-0 left-1/2 w-11 -translate-x-1/2 flex-col justify-evenly pointer-events-none">
                {[0, 1, 2, 3].map((ring) => <span key={ring} className="h-3 rounded-md border-2 border-paper-ink bg-white" />)}
              </div>
            </div>
          </div>

          <div
            ref={tabsRef}
            role="group"
            aria-label="Onglets du classeur"
            onKeyDown={handleTabKeyDown}
            className="relative z-1 flex items-end lg:items-stretch lg:flex-col gap-1.5 px-3 lg:px-0 lg:py-4 -mb-3 lg:mb-0 lg:-ml-4 lg:max-h-[31.375rem] overflow-x-auto lg:overflow-x-hidden overflow-y-hidden lg:overflow-y-auto [scrollbar-width:none]"
          >
            {hits.map((project, i) => {
              const isOpen = project === current;
              return (
                <button
                  key={project.slug}
                  type="button"
                  aria-current={isOpen}
                  onClick={() => openProject(project.slug, i + 1 > position ? 1 : -1)}
                  className={`shrink-0 text-left text-sm leading-tight font-bold max-lg:whitespace-nowrap rounded-t-[0.625rem] lg:rounded-tl-none lg:rounded-r-[0.625rem] cursor-pointer -outline-offset-4! transition-[margin,background-color,color] duration-200 ${
                    isOpen
                      ? 'binder-tab-open min-h-[4.125rem] px-4 pt-1.5 pb-[1.125rem] lg:min-h-[3.3125rem] lg:py-1.5 lg:pl-8 bg-paper text-paper-ink'
                      : 'min-h-[2.875rem] mb-3 px-4 py-1.5 lg:min-h-[3.3125rem] lg:mb-0 lg:ml-4 lg:mr-6 lg:hover:mr-3 bg-tab text-tab-ink hover:bg-tab-hover hover:text-ink'
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <CursorPill />
    </section>
  );
}
