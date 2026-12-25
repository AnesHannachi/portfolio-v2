'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// branch : 'etudes' (branche principale), 'engagement' (branche secondaire) ou 'commun' (toujours visible)
const events = [
  {
    year: '2023',
    branch: 'etudes',
    title: 'Baccalauréat',
    description: 'Lycée Smain Haroune, Koléa. Mention : excellent.',
  },
  {
    year: '2023',
    branch: 'etudes',
    title: 'Cycle Ingénieur Informatique',
    description: "École Nationale Supérieure d'Informatique (ESI), Alger. En 2e année du cycle supérieur, spécialité Systèmes Informatiques et Logiciels (SIL).",
  },
  {
    year: '2024',
    branch: 'engagement',
    title: 'Activities Co-Manager',
    description: "Club Scientifique de l'ESI (CSE).",
  },
  {
    year: '2025',
    branch: 'engagement',
    title: 'HR Co-Manager',
    description: "Club Scientifique de l'ESI (CSE).",
  },
  {
    year: '2026',
    branch: 'engagement',
    title: "Vice-Président du Club Scientifique de l'ESI (CSE)",
    description: "Organisation et coordination d'événements :",
    tags: ['HackIn', 'DataHack', 'InnovDigitale', 'CCC'],
  },
  {
    year: "Aujourd'hui",
    branch: 'commun',
    kind: 'now',
    title: "Et si la suite s'écrivait avec vous ?",
    description: 'Disponible pour des projets à distance.',
  },
  {
    year: '2028',
    branch: 'etudes',
    kind: 'next',
    title: 'Fin du cycle ingénieur',
  },
];

const FORK = events.findIndex((event) => event.branch === 'engagement');
const NOW = events.findIndex((event) => event.kind === 'now');
const NEXT = events.findIndex((event) => event.kind === 'next');

const filters = [
  { id: 'tout', label: 'Tout' },
  { id: 'etudes', label: 'Études' },
  { id: 'engagement', label: 'Engagement' },
];

const branchLabels = { etudes: 'études', engagement: 'engagement' };

// Position des points et tracé des deux branches, d'après la place réelle des lignes
function measure(list) {
  const small = window.innerWidth < 768;
  const { top, left } = list.getBoundingClientRect();
  // Les branches occupent l'espace libre avant les cartes, quelle que soit sa largeur
  const [year, card] = list.firstElementChild.children;
  const rail = card.getBoundingClientRect().left - (small ? left : year.getBoundingClientRect().right);
  const mainX = Math.round(rail * (small ? 0.16 : 0.31));
  const sideX = Math.round(rail * (small ? 0.61 : 0.69));
  const ys = [...list.children].map((row) => {
    const rect = (small ? row.firstElementChild : row).getBoundingClientRect();
    return rect.top - top + rect.height / 2;
  });

  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const start = ys[FORK];
  const end = ys[NOW];
  const up = Math.min(70, (start - ys[FORK - 1]) * 0.7);
  const down = Math.min(60, (end - start) * 0.6);

  return {
    mainX,
    sideX,
    ys,
    mainPath: `M${mainX} ${ys[0]}V${end}`,
    sidePath:
      `M${mainX} ${start - up}C${mainX} ${start - up * 0.35} ${sideX} ${start - up * 0.65} ${sideX} ${start}` +
      `V${end - down}C${sideX} ${end - down * 0.35} ${mainX} ${end - down * 0.65} ${mainX} ${end}`,
    nextPath: `M${mainX} ${end + rem * 1.125}V${ys[NEXT] - rem * 0.875}`,
  };
}

function Graph({ graph, reached, isDimmed, clipRef }) {
  const fade = (branch) => `transition-opacity duration-300 ${isDimmed(branch) ? 'opacity-20' : ''}`;

  return (
    <svg
      aria-hidden="true"
      className="absolute top-0 left-0 md:left-(--year) w-[3.875rem] md:w-(--rail) h-full overflow-visible pointer-events-none"
      fill="none"
      strokeWidth="0.25rem"
      strokeLinecap="round"
    >
      <defs>
        <clipPath id="parcours-clip">
          <rect ref={clipRef} x="-20" y="-20" width="1000" height="0" />
        </clipPath>
      </defs>

      <path d={graph.nextPath} stroke="#374151" strokeDasharray="0.0625rem 0.6875rem" className={fade('etudes')} />
      <path d={graph.sidePath} stroke="#252a3d" className={fade('engagement')} />
      <path d={graph.mainPath} stroke="#252a3d" className={fade('etudes')} />
      <g clipPath="url(#parcours-clip)">
        <path d={graph.sidePath} stroke="#e2e8f0" className={fade('engagement')} />
        <path d={graph.mainPath} className={`stroke-accent ${fade('etudes')}`} />
      </g>

      {events.map((event, i) => {
        const isOn = i < reached;
        const side = event.branch === 'engagement';
        const isNow = event.kind === 'now';
        let colors = 'fill-[#05050f] stroke-[#374151]';
        if (isOn && isNow) colors = 'fill-[#05050f] stroke-accent';
        else if (isOn) colors = side ? 'fill-[#e2e8f0] stroke-[#e2e8f0]' : 'fill-accent stroke-accent';

        return (
          <circle
            key={event.title}
            cx={side ? graph.sideX : graph.mainX}
            cy={graph.ys[i]}
            r={isNow ? '0.75rem' : '0.5625rem'}
            strokeWidth={isOn && isNow ? '0.375rem' : '0.25rem'}
            className={`transition-[fill,stroke,opacity] duration-300 ${colors} ${isDimmed(event.branch) ? 'opacity-20' : ''}`}
          />
        );
      })}
    </svg>
  );
}

function EventCard({ event, onContactClick }) {
  if (event.kind === 'now') {
    return (
      <div className="rounded-2xl bg-btn px-5 py-[1.125rem] md:px-7 md:py-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 transition-colors duration-300">
        <div>
          <h3 className="text-lg md:text-xl leading-snug mb-1.5">{event.title}</h3>
          <p className="text-white leading-relaxed">{event.description}</p>
        </div>
        <button
          type="button"
          onClick={onContactClick}
          className="w-full md:w-auto min-h-[2.875rem] px-[1.375rem] py-2 rounded-lg bg-white text-[#05050f] font-bold cursor-pointer transition-transform duration-150 active:scale-97"
        >
          Contactez-moi
        </button>
      </div>
    );
  }

  const isNext = event.kind === 'next';
  let labelColors = 'bg-btn text-white';
  if (isNext) labelColors = 'bg-gray-700 text-white';
  else if (event.branch === 'engagement') labelColors = 'bg-[#e2e8f0] text-[#05050f]';

  return (
    <div className={`rounded-2xl px-5 py-[1.125rem] md:px-7 md:py-6 ${isNext ? 'border-2 border-dashed border-gray-700' : 'glass'}`}>
      <span className={`inline-block px-2.5 py-px rounded-[5px] text-[0.8125rem] font-bold ${labelColors}`}>
        {isNext ? 'à venir' : branchLabels[event.branch]}
      </span>
      <h3 className="text-lg md:text-xl leading-snug mt-2 mb-1.5">{event.title}</h3>
      {event.description && <p className="text-[#aeb4c2] leading-relaxed">{event.description}</p>}
      {event.tags && (
        <ul className="flex flex-wrap gap-2 mt-3.5">
          {event.tags.map((tag) => (
            <li key={tag} className="px-3 py-1 rounded-[7px] bg-white/7 text-sm font-semibold">{tag}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Parcours({ onContactClick }) {
  const listRef = useRef(null);
  const clipRef = useRef(null);
  const [filter, setFilter] = useState('tout');
  const [graph, setGraph] = useState(null);
  const [reached, setReached] = useState(0);

  const isDimmed = (branch) => filter !== 'tout' && branch !== 'commun' && branch !== filter;

  useEffect(() => {
    const list = listRef.current;
    const observer = new ResizeObserver(() => setGraph(measure(list)));
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  // Les branches se remplissent au défilement ; un filtre les affiche en entier
  const draw = useCallback(() => {
    // La liste peut déjà être démontée si l'on quitte la page pendant un défilement
    if (!graph || !listRef.current) return;
    const showAll = filter !== 'tout' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // La ligne de tracé est aux deux tiers de l'écran et descend jusqu'en bas en fin de page
    const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const line = window.innerHeight - Math.min(window.innerHeight * 0.32, Math.max(0, remaining));
    const y = showAll ? 100000 : line - listRef.current.getBoundingClientRect().top;
    clipRef.current.setAttribute('height', Math.max(0, y + 20));
    setReached(graph.ys.filter((cy, i) => i <= NOW && cy <= y).length);
  }, [graph, filter]);

  useEffect(() => {
    draw();
    window.addEventListener('scroll', draw, { passive: true });
    window.addEventListener('resize', draw);
    return () => {
      window.removeEventListener('scroll', draw);
      window.removeEventListener('resize', draw);
    };
  }, [draw]);

  return (
    <section id="parcours" className="section-y bg-[#05050f]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-5 mb-9 md:mb-[3.75rem]">
          <h2 className="title-section font-bold">Mon parcours</h2>
          <div role="group" aria-label="Filtrer le parcours" className="flex gap-1 p-1 rounded-[0.625rem] bg-[#12121d]">
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`min-h-10 px-3.5 md:px-[1.125rem] py-1.5 rounded-[7px] font-bold cursor-pointer transition-colors duration-200 ${
                  filter === id ? 'bg-btn text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative [--year:10.625rem] [--rail:clamp(6rem,12%,9.375rem)]">
          {graph && <Graph graph={graph} reached={reached} isDimmed={isDimmed} clipRef={clipRef} />}
          <ol ref={listRef} className="grid gap-[1.375rem]">
            {events.map((event, i) => (
              <li
                key={event.title}
                className={`grid grid-cols-[minmax(0,1fr)] md:grid-cols-[var(--year)_minmax(0,1fr)] gap-y-2 md:gap-x-(--rail) items-center pl-[3.875rem] md:pl-0 transition-opacity duration-300 ${
                  isDimmed(event.branch) ? 'opacity-25' : ''
                }`}
              >
                <p
                  className={`font-display leading-[1.1] lining-nums transition-colors duration-300 ${
                    event.kind === 'now' ? 'text-xl md:text-2xl' : 'text-xl md:text-[2.1rem]'
                  } ${i < reached ? 'text-white' : 'text-[#7b8494]'}`}
                >
                  {event.year}
                </p>
                <EventCard event={event} onContactClick={onContactClick} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
