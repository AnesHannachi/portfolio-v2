'use client';

import { FileText, ScanText } from 'lucide-react';
import { FaReact, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiExpress,
  SiGo,
  SiLangchain,
  SiLanggraph,
  SiFigma,
  SiJavascript,
  SiHtml5,
  SiPython,
  SiFastapi,
  SiPydantic,
  SiPytorch,
  SiHuggingface,
  SiMeta,
  SiOpencv,
  SiUv,
  SiPytest,
} from 'react-icons/si';
import { IoLogoCss3 } from 'react-icons/io5';
import { FigmaColorLogo, OpenCvColorLogo, PytestColorLogo, PythonColorLogo } from '@/components/ColorLogos';

// color : couleur réelle de la marque au survol (blanc pour les marques noires, illisibles sur ce fond)
// colorLogo : version complète pour les logos à plusieurs couleurs
// noLink : outil présent dans tous les projets, logo coloré au survol mais sans recherche
// Ligne du haut : web et outils
const webSkills = [
  { name: 'HTML',         icon: SiHtml5,       color: '#E34F26' },
  { name: 'CSS',          icon: IoLogoCss3,    color: '#1572B6' },
  { name: 'JavaScript',   icon: SiJavascript,  color: '#F7DF1E' },
  { name: 'React.js',     icon: FaReact,       color: '#61DAFB' },
  { name: 'Next.js',      icon: SiNextdotjs,   color: '#ffffff' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js',      icon: FaNodeJs,      color: '#5FA04E' },
  { name: 'Express',      icon: SiExpress,     color: '#ffffff' },
  { name: 'Go',           icon: SiGo,          color: '#00ADD8' },
  { name: 'PostgreSQL',   icon: SiPostgresql,  color: '#4169E1' },
  { name: 'MySQL',        icon: SiMysql,       color: '#4479A1' },
  { name: 'Git',          icon: FaGitAlt,      color: '#F05032', noLink: true },
  { name: 'GitHub',       icon: FaGithub,      color: '#ffffff', noLink: true },
  { name: 'Figma',        icon: SiFigma,       colorLogo: FigmaColorLogo },
];

// Ligne du bas : Python et IA
const aiSkills = [
  { name: 'Python',       icon: SiPython,      colorLogo: PythonColorLogo },
  { name: 'LangChain',    icon: SiLangchain,   color: '#ffffff' },
  { name: 'LangGraph',    icon: SiLanggraph,   color: '#ffffff' },
  { name: 'FastAPI',      icon: SiFastapi,     color: '#009688' },
  { name: 'Pydantic',     icon: SiPydantic,    color: '#E92063' },
  { name: 'PyTorch',      icon: SiPytorch,     color: '#EE4C2C' },
  { name: 'Hugging Face', icon: SiHuggingface, color: '#FFD21E' },
  { name: 'NLLB-200',     icon: SiMeta,        color: '#0082FB' },
  { name: 'OpenCV',       icon: SiOpencv,      colorLogo: OpenCvColorLogo },
  // Sans logo officiel dans react-icons : pictogramme
  { name: 'Tesseract OCR', icon: ScanText,     color: '#5C9DFF' },
  { name: 'EasyOCR',      icon: ScanText,      color: '#5C9DFF' },
  { name: 'PyMuPDF',      icon: FileText,      color: '#F97316' },
  { name: 'pdfplumber',   icon: FileText,      color: '#F97316' },
  { name: 'Astral uv',    icon: SiUv,          color: '#DE5FE9' },
  { name: 'Pytest',       icon: SiPytest,      colorLogo: PytestColorLogo },
];

// 5 copies pour une boucle sans coupure : l'animation avance de 20 %, soit une copie
const COPIES = 5;

// isCopy : répétition décorative, ignorée au clavier et par les lecteurs d'écran
function SkillItem({ skill, isCopy, onSelect }) {
  const { name, icon: Icon, color, colorLogo: ColorLogo, noLink } = skill;
  const Tag = noLink ? 'div' : 'button';
  const action = noLink ? {} : {
    type: 'button',
    onClick: () => onSelect?.(name),
    title: `Voir les projets avec ${name}`,
    tabIndex: isCopy ? -1 : undefined,
  };

  return (
    <Tag
      {...action}
      aria-hidden={isCopy || undefined}
      style={{ '--brand': color }}
      className={`group shrink-0 flex flex-col items-center gap-2 sm:gap-3 mx-4 sm:mx-8 md:mx-10 rounded-lg ${noLink ? 'cursor-default' : 'cursor-pointer'}`}
    >
      <span className="relative block w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20">
        <Icon
          aria-hidden="true"
          className={`w-full h-full text-gray-400 transition-[color,opacity] duration-200 ${
            ColorLogo
              ? 'group-hover:opacity-0 group-focus-visible:opacity-0'
              : 'group-hover:text-(--brand) group-focus-visible:text-(--brand)'
          }`}
        />
        {ColorLogo && (
          <ColorLogo className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
      </span>
      <span className="text-xs font-medium text-gray-400 whitespace-nowrap transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
        {name}
      </span>
    </Tag>
  );
}

// Bande défilante : pause au survol, clic = projets qui utilisent la techno
// Durée d'un tour : 2,5 s par logo, pour garder la même vitesse sur les deux lignes
function SkillRow({ skills, reverse = false, onSelect }) {
  return (
    <div className="skills-marquee w-full overflow-hidden motion-reduce:overflow-x-auto py-2">
      <div
        className="flex w-max animate-scroll-left"
        style={{ '--duration': `${skills.length * 2.5}s`, animationDirection: reverse ? 'reverse' : undefined }}
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          skills.map((skill) => (
            <SkillItem key={`${copy}-${skill.name}`} skill={skill} isCopy={copy > 0} onSelect={onSelect} />
          ))
        )}
      </div>
    </div>
  );
}

export default function Skills({ onTechSelect }) {
  return (
    <section id="skills" className="dark-band py-[clamp(2rem,6vw,4rem)] overflow-hidden">
      <div className="wrap mb-10 md:mb-16">
        <h2 className="title-section font-bold text-white">
          Mes compétences <span className="accent-text">techniques</span>
        </h2>
      </div>

      {/* Deux lignes qui défilent en sens inverse */}
      <div className="space-y-6 md:space-y-10">
        <SkillRow skills={webSkills} onSelect={onTechSelect} />
        <SkillRow skills={aiSkills} reverse onSelect={onTechSelect} />
      </div>
    </section>
  );
}
