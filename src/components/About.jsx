'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';


const DEFAULT_PARTICLE_COUNT = 8;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '59, 130, 246'; // bleu accent du site (#3B82F6)
const MOBILE_BREAKPOINT = 768;

const createParticleElement = (x, y, color = DEFAULT_GLOW_COLOR) => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = radius => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75,
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

// --- Carte avec effet particles + glow (repris de MagicBento) ---
const ParticleCard = ({
  children,
  className = '',
  style,
  disableAnimations = false,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = false,
  clickEffect = true,
  enableMagnetism = false,
}) => {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;
    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();

    particlesRef.current.forEach(particle => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        },
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;
    if (!particlesInitialized.current) initializeParticles();

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true);
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        });

        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true,
        });
      }, index * 100);

      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();

      if (enableTilt) {
        gsap.to(element, { rotateX: 5, rotateY: 5, duration: 0.3, ease: 'power2.out', transformPerspective: 1000 });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();

      if (enableTilt) {
        gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.3, ease: 'power2.out' });
      }
      if (enableMagnetism) {
        gsap.to(element, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      }
    };

    const handleMouseMove = e => {
      if (!enableTilt && !enableMagnetism) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      if (enableTilt) {
        gsap.to(element, {
          rotateX: ((y - centerY) / centerY) * -10,
          rotateY: ((x - centerX) / centerX) * 10,
          duration: 0.1,
          ease: 'power2.out',
          transformPerspective: 1000,
        });
      }

      if (enableMagnetism) {
        magnetismAnimationRef.current = gsap.to(element, {
          x: (x - centerX) * 0.05,
          y: (y - centerY) * 0.05,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };

    const handleClick = e => {
      if (!clickEffect) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.4) 0%, rgba(${glowColor}, 0.2) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

      element.appendChild(ripple);

      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        { scale: 1, opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => ripple.remove() }
      );
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('click', handleClick);

    return () => {
      isHoveredRef.current = false;
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('click', handleClick);
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, clickEffect, glowColor]);

  return (
    <div ref={cardRef} className={`${className} relative overflow-hidden`} style={{ ...style, position: 'relative', overflow: 'hidden' }}>
      {children}
    </div>
  );
};

// --- Spotlight global qui suit la souris sur toute la grille ---
const GlobalSpotlight = ({ gridRef, disableAnimations = false, enabled = true, spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS, glowColor = DEFAULT_GLOW_COLOR }) => {
  const spotlightRef = useRef(null);

  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.15) 0%,
        rgba(${glowColor}, 0.08) 15%,
        rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%,
        rgba(${glowColor}, 0.01) 65%,
        transparent 70%);
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = e => {
      if (!spotlightRef.current || !gridRef.current) return;

      const section = gridRef.current.closest('.bento-section');
      const rect = section?.getBoundingClientRect();
      const mouseInside = rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;

      const cards = gridRef.current.querySelectorAll('.card');

      if (!mouseInside) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
        cards.forEach(card => card.style.setProperty('--glow-intensity', '0'));
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.max(
          0,
          Math.hypot(e.clientX - (cardRect.left + cardRect.width / 2), e.clientY - (cardRect.top + cardRect.height / 2)) -
            Math.max(cardRect.width, cardRect.height) / 2
        );
        minDistance = Math.min(minDistance, distance);
        const glowIntensity = distance <= proximity ? 1 : distance <= fadeDistance ? (fadeDistance - distance) / (fadeDistance - proximity) : 0;
        updateCardGlowProperties(card, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });

      gsap.to(spotlightRef.current, { left: e.clientX, top: e.clientY, duration: 0.1, ease: 'power2.out' });

      const targetOpacity = minDistance <= proximity ? 0.8 : minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0;
      gsap.to(spotlightRef.current, { opacity: targetOpacity, duration: targetOpacity > 0 ? 0.2 : 0.5, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gridRef.current?.querySelectorAll('.card').forEach(card => card.style.setProperty('--glow-intensity', '0'));
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

  return null;
};

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return isMobile;
};

export default function About({ onContactClick }) {
  const gridRef = useRef(null);
  const isMobile = useMobileDetection();
  const disableAnimations = isMobile;

  return (
    <section id="about" className="py-16 md:py-24 px-6 bg-[#05050f]">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold mb-10 md:mb-16">A Propos</h2>

        {/* CSS des effets glow/particles */}
        <style>{`
          .bento-section {
            --glow-color: ${DEFAULT_GLOW_COLOR};
          }
          .card--border-glow::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 6px;
            background: radial-gradient(var(--glow-radius, 200px) circle at var(--glow-x, 50%) var(--glow-y, 50%),
              rgba(${DEFAULT_GLOW_COLOR}, calc(var(--glow-intensity, 0) * 0.8)) 0%,
              rgba(${DEFAULT_GLOW_COLOR}, calc(var(--glow-intensity, 0) * 0.4)) 30%,
              transparent 60%);
            border-radius: inherit;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: exclude;
            pointer-events: none;
            opacity: 1;
            transition: opacity 0.3s ease;
            z-index: 1;
          }
          .card--border-glow:hover {
            box-shadow: 0 4px 20px rgba(0,0,0,0.4), 0 0 30px rgba(${DEFAULT_GLOW_COLOR}, 0.2);
          }
          .particle::before {
            content: '';
            position: absolute;
            top: -2px; left: -2px; right: -2px; bottom: -2px;
            background: rgba(${DEFAULT_GLOW_COLOR}, 0.2);
            border-radius: 50%;
            z-index: -1;
          }
        `}</style>

        <GlobalSpotlight gridRef={gridRef} disableAnimations={disableAnimations} spotlightRadius={DEFAULT_SPOTLIGHT_RADIUS} glowColor={DEFAULT_GLOW_COLOR} />

        {/* Bento Grid */}
        <div ref={gridRef} className="bento-section grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
          {/* Card 1: Main Bio & Languages (spans 2 cols) */}
          <ParticleCard
            className="card card--border-glow md:col-span-2 glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start"
            disableAnimations={disableAnimations}
          >
            {/* Photo */}
            <div className="w-full max-w-[200px] aspect-3/4 rounded-xl bg-[#0f0f23] border-2 border-[#1e1e3f] flex items-center justify-center shrink-0">
              <img src="/aneshannachi.png" alt="Anes Hannachi" className="w-full h-full object-cover" />
            </div>
            {/* Bio text and Languages */}
            <div className="flex-1 space-y-6">
              <p className="text-base md:text-lg leading-relaxed text-[#e2e8f0]">
                Étudiant en 1ère année cycle ingénieur à l&apos;ESI d&apos;Alger (2023–2028), passionné par le développement web et le design UI/UX. J&apos;ai une expérience pratique en front-end à travers des projets concrets, avec un intérêt marqué pour l&apos;écosystème JavaScript, l&apos;architecture système et les agents IA.
              </p>
              <div>
                <h4 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Langues</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-accent">Arabe (natif)</span>
                  <span className="badge-accent">Français (courant)</span>
                  <span className="badge-accent">Anglais (intermédiaire)</span>
                </div>
              </div>
            </div>
          </ParticleCard>

          {/* Card 2: Contact Info & Availability (spans 1 col) */}
          <ParticleCard
            className="card card--border-glow glass rounded-2xl p-6 flex flex-col justify-between space-y-6"
            disableAnimations={disableAnimations}
          >
            <div>
              <p className="text-sm text-gray-400 mb-4 font-semibold uppercase tracking-wide">Contact</p>
              <div className="space-y-3">
                <a
                  href="mailto:na_hannachi@esi.dz"
                  className="flex items-center gap-3 text-sm text-[#e2e8f0] hover:text-[#3B82F6] transition-colors group min-w-0"
                >
                  <span className="w-6 h-6 rounded bg-[#1e2a4a] flex items-center justify-center text-xs group-hover:bg-[#3B82F6]/20 shrink-0">✉</span>
                  <span className="truncate">na_hannachi@esi.dz</span>
                </a>
                <a
                  href="https://github.com/AnesHannachi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#e2e8f0] hover:text-[#3B82F6] transition-colors group min-w-0"
                >
                  <span className="w-6 h-6 rounded bg-[#1e2a4a] flex items-center justify-center text-xs group-hover:bg-[#3B82F6]/20 shrink-0">⊙</span>
                  <span className="truncate">github.com/AnesHannachi</span>
                </a>
                <a
                  href="tel:+213675171141"
                  className="flex items-center gap-3 text-sm text-[#e2e8f0] hover:text-[#3B82F6] transition-colors group min-w-0"
                >
                  <span className="w-6 h-6 rounded bg-[#1e2a4a] flex items-center justify-center text-xs group-hover:bg-[#3B82F6]/20 shrink-0">☎</span>
                  <span>+213 675 171 141</span>
                </a>
                <div className="flex items-center gap-3 text-sm text-[#e2e8f0]">
                  <span className="w-6 h-6 rounded bg-[#1e2a4a] flex items-center justify-center text-xs shrink-0">📍</span>
                  <span>Bordj Bou Arréridj, Algérie</span>
                </div>
              </div>
            </div>
            <div className="border-t border-[#1e1e3f] pt-4">
              <p className="text-xs text-gray-400 mb-1">Disponibilité</p>
              <p className="text-sm font-semibold">Disponible pour des projets à distance</p>
            </div>
          </ParticleCard>

          {/* Card 3: Tech stack card */}
          <ParticleCard className="card card--border-glow glass rounded-2xl p-6" disableAnimations={disableAnimations}>
            <p className="text-sm text-gray-400 mb-4 font-semibold uppercase tracking-wide">Ma stack technique</p>
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'React', 'Tailwind', 'Node.js', 'Python', 'Figma'].map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </ParticleCard>

          {/* Card 4: Code snippet card */}
          <ParticleCard className="card card--border-glow glass rounded-2xl p-6" disableAnimations={disableAnimations}>
            <p className="text-sm text-gray-400 mb-4 font-semibold uppercase tracking-wide">Tech enthusiast</p>
            <code className="text-xs text-blue-400 whitespace-pre-wrap">
              const anes = {'{'}<br />
              {'  '}role: "dev",<br />
              {'  '}passion: "UI/UX"<br />
              {'}'}
            </code>
          </ParticleCard>

          {/* Card 5: Education & role card */}
          <ParticleCard className="card card--border-glow md:col-span-2 glass rounded-2xl p-6 md:p-8" disableAnimations={disableAnimations}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-400 mb-1">Actuellement</p>
                <p className="text-base md:text-lg font-bold">Étudiant 1CS à l&apos;ESI Alger</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Aussi</p>
                <p className="text-base font-semibold text-blue-400">Vice-Président du Club Scientifique de l&apos;ESI</p>
                <p className="text-xs text-gray-400 mt-2">Former HR Manager. Organisation d&apos;événements: HackIn, DataHack, InnovDigitale, CCC</p>
              </div>
            </div>
          </ParticleCard>

          {/* Card 6: CTA card */}
          <ParticleCard
            className="card card--border-glow glass rounded-lg p-6 flex flex-col justify-center items-center text-center"
            disableAnimations={disableAnimations}
          >
            <p className="text-sm text-gray-400 mb-4">
              Vous voulez démarrer<br />un projet ensemble ?
            </p>
            <button
              onClick={onContactClick}
              className="group btn-primary text-base sm:text-lg font-bold inline-flex items-center justify-center min-h-[44px] px-7 py-3.5"
            >
              <span className="inline-flex items-center justify-center w-0 opacity-0 -translate-x-2 group-hover:w-5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 overflow-hidden">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </span>
              <span>Contactez-moi</span>
              <span className="inline-flex items-center justify-center w-5 opacity-100 translate-x-0 group-hover:w-0 group-hover:opacity-0 group-hover:translate-x-2 transition-all duration-300 overflow-hidden">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </button>
          </ParticleCard>
        </div>
      </div>
    </section>
  );
}