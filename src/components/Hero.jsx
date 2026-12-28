'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

const titleLines = [
  { words: ['Transformer', 'les', 'idées', 'en'], accent: false },
  { words: ['Expériences', 'Utilisateur.'], accent: true },
];

// accent : textes et traits / btn : aplats sous texte blanc / deep : survol
const palettes = [
  { name: 'Bleu', accent: '#3B82F6', btn: '#2563EB', deep: '#1D4ED8' },
  { name: 'Cyan', accent: '#22D3EE', btn: '#0A7896', deep: '#0B5F78' },
  { name: 'Turquoise', accent: '#2DD4BF', btn: '#0B7A6B', deep: '#0A6055' },
  { name: 'Pétrole', accent: '#3A9DAE', btn: '#0B5563', deep: '#08414C' },
];

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 1;
const DOT_GAP = 34;
const DOT_RADIUS = 190;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Grille de points : ceux proches du curseur grossissent et prennent la couleur d'accent
function DotGrid({ sectionRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const ctx = canvas.getContext('2d');
    let pointer = null;
    let last = null;
    let power = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const width = section.clientWidth;
      const height = section.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      const styles = getComputedStyle(section);
      const accent = styles.getPropertyValue('--accent').trim();
      const dot = styles.getPropertyValue('--dot').trim();
      const target = pointer ? 1 : 0;
      power += (target - power) * 0.14;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (let y = 18; y < height; y += DOT_GAP) {
        for (let x = 18; x < width; x += DOT_GAP) {
          const near = last ? Math.max(0, 1 - Math.hypot(x - last.x, y - last.y) / DOT_RADIUS) * power : 0;
          ctx.fillStyle = near > 0.03 ? accent : dot;
          ctx.beginPath();
          ctx.arc(x, y, 1.3 + near * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (Math.abs(target - power) > 0.01) requestDraw();
    };
    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const handleMove = (e) => {
      const rect = section.getBoundingClientRect();
      pointer = last = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      requestDraw();
    };
    const handleLeave = () => {
      pointer = null;
      requestDraw();
    };

    const observer = new ResizeObserver(requestDraw);
    observer.observe(section);
    // Redessine quand le thème ou la couleur du site change
    const themeObserver = new MutationObserver(requestDraw);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style'] });
    if (!prefersReducedMotion()) {
      section.addEventListener('pointermove', handleMove);
      section.addEventListener('pointerleave', handleLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      section.removeEventListener('pointermove', handleMove);
      section.removeEventListener('pointerleave', handleLeave);
    };
  }, [sectionRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// Portrait présenté comme dans un outil de design : coin à tirer et taille en direct
function Portrait() {
  const boxRef = useRef(null);
  const frameRef = useRef(null);
  const dragRef = useRef(null);
  const [zoom, setZoom] = useState(0.88);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const frame = frameRef.current;
    const observer = new ResizeObserver(() => {
      setSize({ width: frame.offsetWidth, height: frame.offsetHeight });
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const applyZoom = (value) => setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value)));

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true });
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, zoom };
  };
  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (drag) applyZoom(drag.zoom + ((e.clientX - drag.x) * 2) / boxRef.current.offsetWidth);
  };
  const handlePointerEnd = () => {
    dragRef.current = null;
  };
  const handleKeyDown = (e) => {
    const step = { ArrowRight: 0.04, ArrowUp: 0.04, ArrowLeft: -0.04, ArrowDown: -0.04 }[e.key];
    if (!step) return;
    e.preventDefault();
    applyZoom(zoom + step);
  };

  return (
    <div ref={boxRef} className="portrait-box">
      <div ref={frameRef} className="portrait-frame" style={{ '--zoom': zoom }}>
        <span aria-hidden="true" className="absolute -left-0.5 bottom-[calc(100%+8px)] text-sm font-semibold text-accent">
          portrait
        </span>
        <div className="absolute left-0 bottom-0 w-full aspect-square rounded-full bg-btn transition-colors duration-300" />
        <div className="portrait-clip">
          <Image src="/aneshannachi.webp" alt="Anes Hannachi, souriant, bras croisés" width={612} height={408} priority />
        </div>
        <span className="portrait-handle -left-[7px] -top-[7px]" />
        <span className="portrait-handle -right-[7px] -top-[7px]" />
        <span className="portrait-handle -left-[7px] -bottom-[7px]" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Taille du portrait"
          aria-valuemin={MIN_ZOOM * 100}
          aria-valuemax={MAX_ZOOM * 100}
          aria-valuenow={Math.round(zoom * 100)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onKeyDown={handleKeyDown}
          className="portrait-grip"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] px-2.5 py-px rounded-[5px] bg-btn text-white text-[0.8125rem] font-bold whitespace-nowrap tabular-nums"
        >
          {size ? `${size.width} × ${size.height}` : '\u00a0'}
        </span>
      </div>
    </div>
  );
}

function ColorPicker() {
  const [selected, setSelected] = useState(palettes[0].name);

  // La couleur reste active quand on revient d'une autre page
  useEffect(() => {
    const current = document.documentElement.style.getPropertyValue('--accent').trim();
    const palette = palettes.find((p) => p.accent === current);
    if (palette) setSelected(palette.name);
  }, []);

  const applyPalette = ({ name, accent, btn, deep }) => {
    const root = document.documentElement.style;
    root.setProperty('--accent', accent);
    root.setProperty('--btn', btn);
    root.setProperty('--deep', deep);
    setSelected(name);
  };

  return (
    <div
      role="group"
      aria-label="Couleur du site"
      className="flex items-center gap-1 py-1.5 pr-2.5 pl-3.5 sm:pl-[1.125rem] rounded-xl bg-panel border border-line text-[0.9375rem] font-semibold"
    >
      <span className="mr-2">Changez la couleur</span>
      {palettes.map((palette) => (
        <button
          key={palette.name}
          type="button"
          aria-label={palette.name}
          aria-pressed={selected === palette.name}
          onClick={() => applyPalette(palette)}
          className="group w-10 h-10 grid place-items-center rounded-full cursor-pointer"
        >
          <span
            className="block w-[1.375rem] h-[1.375rem] rounded-full transition-transform duration-200 group-hover:scale-120 group-aria-pressed:outline-2 group-aria-pressed:outline-offset-3 group-aria-pressed:outline-ink"
            style={{ backgroundColor: palette.accent }}
          />
        </button>
      ))}
    </div>
  );
}

export default function Hero({ onContactClick }) {
  const sectionRef = useRef(null);

  // La photo suit légèrement le curseur
  const handlePointerMove = useCallback((e) => {
    if (prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', `${((e.clientX - rect.left) / rect.width - 0.5) * 18}px`);
    e.currentTarget.style.setProperty('--py', `${((e.clientY - rect.top) / rect.height) * 8}px`);
  }, []);

  let wordIndex = 0;

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-page"
    >
      <DotGrid sectionRef={sectionRef} />

      <div className="relative z-10 wrap grid min-[901px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-14 min-[901px]:gap-[4%] items-center min-[901px]:min-h-svh pt-[7.5rem] pb-14 min-[901px]:pt-[6.25rem] min-[901px]:pb-12">
        {/* Texte */}
        <div>
          <p className="text-sm font-mono text-muted">{'// Développeur Web basé en Algérie'}</p>

          <h1 className="mt-5 mb-6 text-[clamp(1.9rem,9vw,4rem)] min-[901px]:text-[clamp(2.1rem,5.3vw,4.6rem)] leading-[1.08]">
            {titleLines.map((line) => (
              <span key={line.words[0]} className={`block max-[900px]:text-balance ${line.accent ? 'accent-text' : ''}`}>
                {line.words.map((word) => (
                  <span key={word}>
                    <span className="animate-word" style={{ animationDelay: `${wordIndex++ * 70}ms` }}>
                      {word}
                    </span>{' '}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="max-w-[33em] text-lg leading-[1.65] text-body">
            Salut, je suis Anes Hannachi, étudiant ingénieur à l&apos;ESI et développeur web passionné par le front-end et l&apos;UI/UX.
          </p>

          <div className="flex flex-col min-[421px]:flex-row flex-wrap gap-3 mt-[2.125rem]">
            <a href="#projects" className="group btn-primary !inline-flex items-center justify-center gap-2.5 min-h-[3.25rem] !text-[1.05rem]">
              Voir mes projets
              <ArrowDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1" strokeWidth={2.5} />
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="min-h-[3.25rem] px-[1.625rem] py-3 rounded-lg border-2 border-outline text-[1.05rem] font-bold cursor-pointer transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Me contacter
            </button>
          </div>
        </div>

        {/* Portrait + couleur du site */}
        <div className="flex flex-col items-center gap-11">
          <Portrait />
          <ColorPicker />
        </div>
      </div>
    </section>
  );
}
