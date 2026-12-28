'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Smartphone } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import LitCard from '@/components/LitCard';
import { EMAIL, GITHUB_URL, PHONE, PHONE_HREF } from '@/data/contact';

const languages = [
  { name: 'Arabe', level: 'natif' },
  { name: 'Français', level: 'courant' },
  { name: 'Anglais', level: 'intermédiaire' },
];

// Code affiché dans l'onglet « En code » : k = mot-clé, s = chaîne
const codeParts = [
  ['k', 'const'], ['', ' anes = {\n  role: '], ['s', '"développeur web"'],
  ['', ',\n  passion: '], ['s', '"intelligence artificielle"'],
  ['', ',\n  ecole: '], ['s', '"ESI Alger"'],
  ['', ',\n  projets: ['], ['s', '"interfaces"'], ['', ', '], ['s', '"services"'], ['', ', '], ['s', '"équipe"'],
  ['', '],\n  engagement: ['], ['s', '"organiser"'], ['', ', '], ['s', '"communiquer"'],
  ['', '],\n  disponible: '], ['k', 'true'], ['', ',\n};'],
];
const codeLength = codeParts.reduce((total, [, text]) => total + text.length, 0);
const codeColors = { k: 'text-accent', s: 'text-code', '': '' };

function CodePanel({ active }) {
  const [typed, setTyped] = useState(0);

  // Le code se tape à chaque ouverture de l'onglet
  useEffect(() => {
    if (!active) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let count = reduced ? codeLength : 0;
    const timer = setInterval(() => {
      count = Math.min(codeLength, count + 1);
      setTyped(count);
      if (count === codeLength) clearInterval(timer);
    }, 12);
    return () => {
      clearInterval(timer);
      setTyped(0);
    };
  }, [active]);

  let offset = 0;
  return (
    <code className="block whitespace-pre-wrap font-mono text-[clamp(0.82rem,1.2vw,1rem)] leading-[1.7]">
      {codeParts.map(([type, text], i) => {
        const visible = Math.max(0, Math.min(text.length, typed - offset));
        offset += text.length;
        return (
          <span key={i} className={codeColors[type]}>
            {text.slice(0, visible)}
            {/* Le reste garde sa place pour que la carte ne bouge pas */}
            <span className="invisible">{text.slice(visible)}</span>
          </span>
        );
      })}
    </code>
  );
}

// Mot-clé qui met en avant les projets utilisant une techno
function TechLink({ tech, onSelect, children }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(tech)}
      title={`Voir les projets avec ${tech}`}
      className="cursor-pointer whitespace-nowrap text-ink hover:text-white transition-shadow duration-300 shadow-[inset_0_-2px_var(--accent)] hover:shadow-[inset_0_-1.4em_var(--btn)]"
    >
      {children}
    </button>
  );
}

function BioCard({ onTechSelect }) {
  const [tab, setTab] = useState(0);
  const tabRefs = useRef([]);

  const handleKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = 1 - tab;
    setTab(next);
    tabRefs.current[next]?.focus();
  };
  const panelClass = (index) =>
    `[grid-area:1/1] min-w-0 transition-opacity duration-300 ${tab === index ? 'visible opacity-100' : 'invisible opacity-0'}`;

  return (
    <LitCard className="col-span-12 lg:col-span-8 flex flex-col pt-5 px-5 sm:pt-7 sm:px-8">
      <div role="tablist" aria-label="Présentation" className="self-start flex gap-1 p-1 rounded-[0.625rem] bg-well">
        {['En clair', 'En code'].map((label, i) => (
          <button
            key={label}
            ref={(el) => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            id={`about-tab-${i}`}
            aria-controls={`about-panel-${i}`}
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={handleKeyDown}
            className={`min-h-10 px-[1.125rem] py-1.5 rounded-[7px] font-bold cursor-pointer transition-colors duration-200 ${tab === i ? 'bg-btn text-white' : 'text-muted hover:text-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid flex-1 items-center my-[1.625rem]">
        <div role="tabpanel" id="about-panel-0" aria-labelledby="about-tab-0" className={panelClass(0)}>
          <p className="text-[clamp(1.3rem,2.2vw,1.8rem)] leading-[1.35] font-semibold text-ink">
            Étudiant ingénieur à l&apos;ESI d&apos;Alger,{' '}
            <TechLink tech="Next.js" onSelect={onTechSelect}>développeur web</TechLink>{' '}
            et passionné <span className="whitespace-nowrap">d&apos;<TechLink tech="Python" onSelect={onTechSelect}>intelligence artificielle</TechLink>.</span>
          </p>
          <p className="mt-4 max-w-[62ch] text-[1.08rem] leading-[1.65] text-soft">
            Mes projets m&apos;ont appris à concevoir des interfaces, à construire des services et à travailler en équipe.
            Mon engagement associatif m&apos;a appris à organiser, à communiquer et à mener un projet jusqu&apos;au bout.
          </p>
        </div>
        <div role="tabpanel" id="about-panel-1" aria-labelledby="about-tab-1" className={panelClass(1)}>
          <CodePanel active={tab === 1} />
        </div>
      </div>

      <dl className="grid grid-cols-[1fr_1fr_1.25fr] sm:grid-cols-3 -mx-5 sm:-mx-8 border-t border-line divide-x divide-line">
        {languages.map(({ name, level }) => (
          <div key={name} className="py-3.5 pl-3 pr-1.5 first:pl-5 sm:py-4 sm:px-8 sm:first:pl-8">
            <dt className="font-bold">{name}</dt>
            <dd className="text-sm sm:text-[0.9375rem] text-muted">{level}</dd>
          </div>
        ))}
      </dl>
    </LitCard>
  );
}

function InfoCard({ label, title, children }) {
  return (
    <LitCard className="col-span-12 sm:col-span-6 lg:col-span-4 p-5 sm:py-6 sm:px-7">
      <p className="text-[0.9375rem] text-muted">{label}</p>
      <h3 className="mt-1.5 mb-2 text-[1.2rem] leading-[1.3] lining-nums">{title}</h3>
      <p className="text-[0.9375rem] leading-[1.55] text-muted">{children}</p>
    </LitCard>
  );
}

function ContactBar({ onContactClick }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  // Copie l'adresse ; si le navigateur refuse, on ouvre la messagerie
  const handleEmailClick = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const itemClass = 'flex items-center gap-2.5 min-h-11 text-[0.9375rem] font-semibold';
  const linkClass = `${itemClass} transition-colors duration-200 hover:text-accent`;
  const iconClass = 'w-5 h-5 shrink-0 text-accent';

  return (
    <LitCard className="col-span-12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-x-6 gap-y-0.5 sm:gap-y-2.5 px-5 pt-3.5 pb-5 sm:px-7 sm:py-[1.125rem]">
      <a href={`mailto:${EMAIL}`} onClick={handleEmailClick} title="Copier l'adresse" className={linkClass}>
        <Mail className={iconClass} />
        <span className="grid" aria-live="polite">
          <span className={`[grid-area:1/1] ${copied ? 'invisible' : ''}`}>{EMAIL}</span>
          <span className={`[grid-area:1/1] ${copied ? '' : 'invisible'}`}>Adresse copiée</span>
        </span>
      </a>
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <FaGithub className={iconClass} />
        <span>github.com/AnesHannachi</span>
      </a>
      <a href={PHONE_HREF} className={linkClass}>
        <Smartphone className={iconClass} />
        <span>{PHONE}</span>
      </a>
      <p className={itemClass}>
        <MapPin className={iconClass} />
        <span>Bordj Bou Arréridj, Algérie</span>
      </p>
      <button type="button" onClick={onContactClick} className="btn-primary min-h-12 sm:min-h-0 mt-2.5 sm:mt-0 sm:max-xl:ml-auto">
        Contactez-moi
      </button>
    </LitCard>
  );
}

export default function About({ onContactClick, onTechSelect }) {
  return (
    <section id="about" className="section-y bg-page">
      <div className="wrap">
        <h2 className="title-section font-extrabold mb-10 md:mb-16">À propos</h2>

        <div className="grid grid-cols-12 gap-3.5 sm:gap-5">
          {/* Photo sur aplat, logo en fond */}
          <figure className="group relative overflow-hidden col-span-12 lg:col-span-4 lg:row-span-2 min-h-[23.75rem] sm:min-h-[26.25rem] lg:min-h-[30rem] rounded-2xl bg-btn transition-colors duration-300">
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="absolute -left-[12%] -top-[4%] h-[112%] max-w-none fill-none stroke-deep stroke-[74] [stroke-linecap:round] [stroke-linejoin:round] transition-transform duration-700 group-hover:translate-x-[5%]"
            >
              <path d="M58 362 208 102 318 292M443 172 313 398M205 290H318" />
            </svg>
            <img
              src="/aneshannachi.webp"
              alt="Anes Hannachi, bras croisés"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[92%] w-auto max-w-none aspect-[230/408] object-cover origin-bottom transition-transform duration-700 group-hover:scale-104"
            />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2.5 px-4 py-[0.6875rem] rounded-xl bg-caption text-white text-[0.9375rem] font-semibold">
              <span className="w-[0.5625rem] h-[0.5625rem] shrink-0 rounded-full bg-green-400 animate-pulse" />
              Disponible pour des projets à distance
            </figcaption>
          </figure>

          <BioCard onTechSelect={onTechSelect} />

          <InfoCard label="Actuellement" title="Étudiant 2CS à l'ESI Alger">
            Spécialité Systèmes Informatiques et Logiciels (SIL), <span className="whitespace-nowrap">2023–2028</span>.
          </InfoCard>
          <InfoCard label="Aussi" title="Vice-Président du Club Scientifique de l'ESI">
            Avant : HR Co-Manager, Activities Co-Manager. Événements : HackIn, DataHack, InnovDigitale, CCC.
          </InfoCard>

          <ContactBar onContactClick={onContactClick} />
        </div>
      </div>
    </section>
  );
}
