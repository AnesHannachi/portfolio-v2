import { FileText, ScanText } from 'lucide-react';
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiExpress,
  SiGo,
  SiLangchain,
  SiLanggraph,
  SiJavascript,
  SiFastapi,
  SiHuggingface,
  SiPytest,
  SiPydantic,
  SiPytorch,
  SiMeta,
  SiOpencv,
  SiUv,
  SiGsap,
  SiFigma,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

// Nom de la techno → { icon, color }
const techIcons = {
  'Next.js':      { icon: SiNextdotjs,   color: '#ffffff' },
  'React.js':     { icon: FaReact,       color: '#61DAFB' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8' },
  'Node.js':      { icon: FaNodeJs,      color: '#6BBF47' },
  'Express':      { icon: SiExpress,     color: '#ffffff' },
  'Go':           { icon: SiGo,          color: '#00ADD8' },
  'PostgreSQL':   { icon: SiPostgresql,  color: '#6B8CFF' },
  'Python':       { icon: FaPython,      color: '#3B82F6' },
  'JavaScript':   { icon: SiJavascript,  color: '#F7DF1E' },
  'LangChain':    { icon: SiLangchain,   color: '#ffffff' },
  'LangGraph':    { icon: SiLanggraph,   color: '#ffffff' },
  'FastAPI':      { icon: SiFastapi,     color: '#00A393' },
  'Hugging Face': { icon: SiHuggingface, color: '#FFD21E' },
  'Pydantic':     { icon: SiPydantic,    color: '#E92063' },
  'PyTorch':      { icon: SiPytorch,     color: '#EE4C2C' },
  'NLLB-200':     { icon: SiMeta,        color: '#0082FB' },
  'OpenCV':       { icon: SiOpencv,      color: '#5C9DFF' },
  'Astral uv':    { icon: SiUv,          color: '#DE5FE9' },
  // Sans logo officiel dans react-icons : pictogramme
  'Tesseract OCR': { icon: ScanText,     color: '#5C9DFF' },
  'EasyOCR':      { icon: ScanText,      color: '#5C9DFF' },
  'PyMuPDF':      { icon: FileText,      color: '#F97316' },
  'pdfplumber':   { icon: FileText,      color: '#F97316' },
  'Pytest':       { icon: SiPytest,      color: '#0A9EDC' },
  'GSAP':         { icon: SiGsap,        color: '#0AE448' },
  'Figma':        { icon: SiFigma,       color: '#F24E1E' },
  'LLM APIs':     { icon: TbApi,         color: '#F97316' },
  'APIs':         { icon: TbApi,         color: '#F97316' },
  'Discord API':  { icon: TbApi,         color: '#5865F2' },
  'Telegram API': { icon: TbApi,         color: '#26A5E4' },
  'Claude API':   { icon: TbApi,         color: '#F97316' },
  'GPT-4':        { icon: TbApi,         color: '#10A37F' },
  'JWT Auth':     { icon: TbApi,         color: '#FB923C' },
  'API REST':     { icon: TbApi,         color: '#F97316' },
};

// Avec onSelect, le badge devient un bouton qui cherche les projets liés ; solid : fond plein, pour les pages du classeur
export default function TechBadge({ tech, solid = false, onSelect }) {
  const { icon: Icon, color } = techIcons[tech] ?? {};
  const className = `flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
    solid ? 'bg-paper-ink border-paper-ink text-[#e2e8f0]' : 'bg-badge border-badge-line text-badge-ink'
  }`;
  const content = (
    <>
      {Icon && <Icon style={{ color }} className="w-4 h-4 shrink-0" aria-hidden="true" />}
      {tech}
    </>
  );

  if (!onSelect) return <span className={className}>{content}</span>;

  return (
    <button
      type="button"
      onClick={() => onSelect(tech)}
      title={`Voir les projets avec ${tech}`}
      className={`${className} cursor-pointer pointer-coarse:min-h-10 hover:border-accent hover:text-white`}
    >
      {content}
    </button>
  );
}
