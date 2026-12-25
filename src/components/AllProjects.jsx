'use client';

import { useState, ViewTransition } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ContactModal from '@/components/ContactModal';
import CursorPill from '@/components/CursorPill';
import Footer from '@/components/Footer';
import LitCard from '@/components/LitCard';
import Navbar from '@/components/Navbar';
import ProjectSearch from '@/components/ProjectSearch';
import ProjectVisual from '@/components/ProjectVisual';
import TechBadge from '@/components/TechBadge';
import { projectsView, searchProjects } from '@/data/projects';

// Toute la carte est cliquable : le lien du titre la recouvre
function ProjectCard({ project }) {
  return (
    <LitCard id={`projet-${project.slug}`} data-visuel className="group overflow-hidden flex md:flex-col">
      <ViewTransition name={`visuel-${project.slug}`} share="visuel" default="none">
        <div className="relative w-[32%] max-w-40 md:w-full md:max-w-none shrink-0 md:aspect-video overflow-hidden bg-gray-950 max-md:[&>span]:hidden">
          <ProjectVisual project={project} className="absolute inset-0 transition-transform duration-500 group-hover:scale-104" />
        </div>
      </ViewTransition>
      <div className="flex flex-col flex-1 min-w-0 px-3.5 sm:px-4 py-3.5 md:px-[1.375rem] md:pt-5 md:pb-[1.375rem]">
        <h2 className="mb-2 text-[clamp(0.94rem,4.4vw,1.06rem)] leading-tight wrap-anywhere text-white lining-nums">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-1">{project.title}</Link>
        </h2>
        <p className="md:mb-[1.125rem] text-sm text-[#a3aab8] max-md:line-clamp-2">{project.description}</p>
        <div className="hidden md:flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech) => <TechBadge key={tech} tech={tech} />)}
        </div>
      </div>
    </LitCard>
  );
}

export default function AllProjects({ initialQuery = '' }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const hits = searchProjects(query);

  // L'adresse suit la recherche : elle peut être partagée et retrouvée au retour
  const changeQuery = (next) => {
    setQuery(next);
    const search = next.trim() ? `?q=${encodeURIComponent(next.trim())}` : '';
    window.history.replaceState(null, '', `/projects${search}`);
  };

  return (
    <main className="min-h-screen bg-[#05050f] text-white">
      <Navbar onContactClick={() => setIsContactOpen(true)} />
      <section
        className="pt-32 pb-16 md:pt-36 md:pb-24"
        onClickCapture={() => { projectsView.from = `/projects${window.location.search}`; }}
      >
        <div className="wrap">
          <Link href="/#projects" className="group inline-flex items-center gap-2 min-h-11 mb-3 font-semibold text-accent">
            <ArrowLeft aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={2.5} />
            Retour au classeur
          </Link>
          <h1 className="mb-8 title-section font-bold">Tous les projets</h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5 mb-[1.625rem]">
            <ProjectSearch query={query} onChange={changeQuery} count={hits.length} />
          </div>
          {hits.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {hits.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          ) : (
            <p className="py-10 text-lg">Aucun projet trouvé. Essayez un autre nom ou une autre techno.</p>
          )}
        </div>
      </section>
      <CursorPill />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <Footer />
    </main>
  );
}
