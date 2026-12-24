'use client';

import { useRef, useState, ViewTransition } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import ProjectVisual from '@/components/ProjectVisual';
import TechBadge from '@/components/TechBadge';
import { getProject, projectsView } from '@/data/projects';

function SectionTitle({ children }) {
  return (
    <h2 className="text-xl md:text-2xl font-bold text-[#e2e8f0] mb-3 md:mb-4 flex items-center gap-2">
      <span className="w-1 h-6 md:h-8 bg-accent rounded-full" />
      {children}
    </h2>
  );
}

function BackLink({ href, className = '' }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 min-h-11 font-semibold text-accent ${className}`}>
      <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={2.5} />
      Retour aux projets
    </Link>
  );
}

const zoomableClass =
  'relative block w-full aspect-video overflow-hidden bg-[#0f0f23] border-[#1e1e3f] cursor-zoom-in transition-colors duration-200 hover:border-accent';

export default function ProjectDetail({ slug }) {
  const project = getProject(slug);
  const dialogRef = useRef(null);
  // Retour au classeur, ou à la page « Tous les projets » si l'on en vient
  const [backHref] = useState(() => `${projectsView.from}#projet-${slug}`);
  // null : fermé, 'main' : visuel principal, sinon chemin de l'aperçu
  const [zoomed, setZoomed] = useState(null);

  const openZoom = (target) => {
    setZoomed(target);
    dialogRef.current.showModal();
  };

  if (!project) {
    return (
      <main className="min-h-screen bg-[#05050f] text-white pt-32 px-6 text-center">
        <h1 className="text-4xl font-bold text-[#e2e8f0] mb-4">Projet non trouvé</h1>
        <BackLink href="/#projects" />
      </main>
    );
  }

  const links = [
    { href: project.demo, text: 'Voir le site' },
    { href: project.github, text: 'Voir sur GitHub' },
  ].filter(({ href }) => href);

  return (
    <main className="min-h-screen bg-[#05050f] text-white">
      <div className="min-h-screen py-16 md:py-28 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <BackLink href={backHref} className="mb-4 md:mb-6" />

          {/* Visuel principal */}
          <div className="mb-8 md:mb-12">
            <ViewTransition name={`visuel-${project.slug}`} share="visuel" default="none">
              <button
                type="button"
                onClick={() => openZoom('main')}
                aria-label="Agrandir l'image du projet"
                className={`${zoomableClass} border-2 rounded-xl mb-6 md:mb-8`}
              >
                <ProjectVisual project={project} />
              </button>
            </ViewTransition>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-[#e2e8f0] mb-4 leading-tight break-words">{project.title}</h1>
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-6">
              {project.role && (
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm bg-white/5 border border-white/10 text-gray-300">{project.role}</span>
              )}
              {project.type && (
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm border border-accent text-accent">{project.type}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="md:col-span-2 space-y-8 md:space-y-12">
              <section>
                <SectionTitle>À propos du projet</SectionTitle>
                <p className="text-gray-400 leading-relaxed text-base md:text-lg">{project.fullDescription}</p>
              </section>

              {project.myRole && (
                <section>
                  <SectionTitle>Mon rôle</SectionTitle>
                  <p className="text-gray-400 leading-relaxed text-base md:text-lg">{project.myRole}</p>
                </section>
              )}

              {project.fullStack.length > 0 && (
                <section>
                  <SectionTitle>Stack technique</SectionTitle>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3">
                    {project.fullStack.map((tech) => <TechBadge key={tech} tech={tech} />)}
                  </div>
                </section>
              )}

              {project.impact.length > 0 && (
                <section>
                  <SectionTitle>Résultats &amp; impact</SectionTitle>
                  <ul className="space-y-3">
                    {project.impact.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-400 text-sm md:text-base">
                        <Check className="w-4 h-4 mt-1 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* La galerie apparaît dès que project.previews contient des images */}
              {project.previews.length > 0 && (
                <section>
                  <SectionTitle>Aperçus</SectionTitle>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.previews.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => openZoom(src)}
                        aria-label={`Agrandir l'aperçu ${i + 1}`}
                        className={`${zoomableClass} border rounded-lg`}
                      >
                        <img src={src} alt={`${project.title}, aperçu ${i + 1}`} loading="lazy" className="w-full h-full object-cover object-top" />
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Résumé */}
            <aside className="md:col-span-1">
              <div className="glass rounded-lg p-6 sticky top-24 space-y-6">
                {links.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 mb-3">{links.length > 1 ? 'Liens du projet' : 'Lien du projet'}</h3>
                    <div className="space-y-3">
                      {links.map(({ href, text }, i) => (
                        <a
                          key={href}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group ${i ? 'btn-secondary' : 'btn-primary'} w-full !inline-flex items-center justify-center gap-1.5 text-base font-bold min-h-[44px]`}
                        >
                          {text}
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                <div className={links.length > 0 ? 'pt-6 border-t border-[#1e1e3f]' : ''}>
                  <h3 className="text-sm font-bold text-gray-400 mb-3">{project.type ? 'Type' : 'Catégorie'}</h3>
                  <p className="text-[#e2e8f0]">{project.type ?? project.category}</p>
                </div>
                {project.role && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 mb-3">Rôle</h3>
                    <p className="text-[#e2e8f0] text-sm">{project.role}</p>
                  </div>
                )}
                {project.fullStack.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 mb-3">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.fullStack.map((tech) => <TechBadge key={tech} tech={tech} />)}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Image agrandie : clic ou Échap pour fermer */}
      <dialog
        ref={dialogRef}
        aria-label="Image agrandie"
        onClick={() => dialogRef.current.close()}
        onClose={() => setZoomed(null)}
        className="m-auto p-0 w-[min(1200px,94vw)] max-w-none max-h-[92vh] aspect-video overflow-hidden rounded-xl bg-[#0f0f23] cursor-zoom-out backdrop:bg-black/90"
      >
        {zoomed === 'main' && <ProjectVisual project={project} />}
        {zoomed && zoomed !== 'main' && <img src={zoomed} alt={`${project.title}, aperçu agrandi`} className="w-full h-full object-contain" />}
      </dialog>
    </main>
  );
}
