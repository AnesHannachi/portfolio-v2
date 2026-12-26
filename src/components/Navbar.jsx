'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { GoArrowUpRight } from 'react-icons/go';
import { ArrowUpRight } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const desktopLinks = [
  { id: 'about', label: 'À propos' },
  { id: 'projects', label: 'Projets' },
  { id: 'skills', label: 'Compétences' },
  { id: 'parcours', label: 'Parcours' },
];

// Hauteur de la barre fermée (60px, suit la taille de base du site)
const BAR_HEIGHT = '3.75rem';

export default function Navbar({ onContactClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const pathname = usePathname();
  const isHome = pathname === '/';

  // Helper: prefix anchor links with '/' when not on home page
  const sectionHref = (anchor) => isHome ? anchor : `/${anchor}`;

  const mobileNavRef = useRef(null);
  const cardsRef = useRef([]);
  const progressRef = useRef(null);

  // Fond de la barre, progression de lecture et section active
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
      }

      let current = null;
      if (isHome) {
        desktopLinks.forEach(({ id }) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top < window.innerHeight * 0.45) current = id;
        });
      }
      setActiveId(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isHome]);

  const cardItems = [
    {
      label: 'À propos',
      subLabel: 'Découvrir mon profil',
      href: sectionHref('#about'),
    },
    {
      label: 'Projets',
      subLabel: 'Voir mes réalisations',
      href: sectionHref('#projects'),
    },
    {
      label: 'Compétences',
      subLabel: 'Stack technique & Outils',
      href: sectionHref('#skills'),
    },
    {
      label: 'Parcours',
      subLabel: 'Mon expérience & Formation',
      href: sectionHref('#parcours'),
    },
    {
      label: 'Contact',
      subLabel: 'Me contacter',
      href: sectionHref('#contact'),
      onClick: onContactClick,
    },
  ];

  const calculateHeight = () => {
    const navEl = mobileNavRef.current;
    if (!navEl) return BAR_HEIGHT;

    const contentEl = navEl.querySelector('.card-nav-content');
    if (contentEl) {
      const wasVisibility = contentEl.style.visibility;
      const wasPointerEvents = contentEl.style.pointerEvents;
      const wasPosition = contentEl.style.position;
      const wasHeight = contentEl.style.height;

      contentEl.style.visibility = 'visible';
      contentEl.style.pointerEvents = 'auto';
      contentEl.style.position = 'static';
      contentEl.style.height = 'auto';

      contentEl.offsetHeight;

      const topBar = navEl.firstElementChild.offsetHeight;
      const padding = 16;
      const contentHeight = contentEl.scrollHeight;

      contentEl.style.visibility = wasVisibility;
      contentEl.style.pointerEvents = wasPointerEvents;
      contentEl.style.position = wasPosition;
      contentEl.style.height = wasHeight;

      // Téléphone à l'horizontale : le menu s'arrête en bas de l'écran et défile
      const available = window.innerHeight - navEl.getBoundingClientRect().top * 2;
      return Math.min(topBar + contentHeight + padding, available);
    }
    return 400;
  };

  useEffect(() => {
    const navEl = mobileNavRef.current;
    if (!navEl) return;

    if (isOpen) {
      const targetHeight = calculateHeight();
      gsap.to(navEl, {
        height: targetHeight,
        duration: 0.4,
        ease: 'power3.out',
      });
      gsap.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.35,
        ease: 'power3.out',
        stagger: 0.06,
        overwrite: 'auto',
      });
    } else {
      gsap.to(cardsRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.2,
        ease: 'power3.in',
      });
      gsap.to(navEl, {
        height: BAR_HEIGHT,
        duration: 0.3,
        ease: 'power3.inOut',
      });
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el;
  };

  return (
    <div className="wrap fixed top-4 inset-x-0 z-50">
      {/* Floating Pill Nav Bar */}
      <nav
        ref={mobileNavRef}
        className={`card-nav ${isOpen ? 'open' : ''} block rounded-2xl shadow-2xl relative overflow-hidden transition-all duration-300 border border-nav-line ${isScrolled ? 'bg-nav/95 backdrop-blur-xl' : 'bg-nav/90 backdrop-blur-md'
          }`}
        style={{ height: BAR_HEIGHT }}
      >
        {/* Top Header Bar */}
        <div className="h-[3.75rem] flex items-center justify-between px-5 z-[2] relative">

          {/* DESKTOP HEADER (md:flex) */}
          <div className="hidden md:flex items-center justify-between w-full ">
            {/* Left: Logo */}
            <a href="/">
              <img src="/aneslogo.png" alt="Anes Hannachi, accueil" width={50} height={50} />
            </a>


            {/* Right: Nav Links + Contact CTA */}
            <div className="flex items-center gap-[clamp(1rem,3vw,2rem)]">
              {desktopLinks.map(({ id, label }) => {
                const isActive = activeId === id;
                return (
                  <a
                    key={id}
                    href={sectionHref(`#${id}`)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex items-center min-h-11 transition-colors duration-300 text-sm font-medium relative group hover:text-white ${isActive ? 'text-white' : 'text-gray-300'}`}
                  >
                    <span>{label}</span>
                    <span className={`absolute bottom-3 left-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`}></span>
                  </a>
                );
              })}
              <ThemeToggle className="-mx-2" />
              <a href={sectionHref('#contact')}
                onClick={(e) => {
                  if (onContactClick) {
                    e.preventDefault();
                    onContactClick();
                  }
                }}
                className="group btn-primary !text-sm sm:!text-base !font-bold !px-4 !py-2 !gap-1.5 inline-flex items-center justify-center">
                <span className="inline-flex items-center justify-center w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 overflow-hidden">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
                <span>Contact</span>
                <span className="inline-flex items-center justify-center w-4 opacity-100 translate-x-0 group-hover:w-0 group-hover:opacity-0 group-hover:translate-x-2 transition-all duration-300 overflow-hidden">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </a>
            </div>
          </div>

          {/* MOBILE HEADER (md:hidden): Left Hamburger | Center Contact | Right Logo */}
          <div className="flex md:hidden items-center justify-between w-full relative h-full">
            {/* Left: Hamburger Menu Icon with 44x44px touch target */}
            <div
              className={`hamburger-menu ${isOpen ? 'open' : ''} group min-w-[2.75rem] min-h-[2.75rem] flex flex-col items-center justify-center cursor-pointer gap-[6px] -ml-2`}
              onClick={toggleMenu}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleMenu();
                }
              }}
              role="button"
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isOpen}
              tabIndex={0}
              style={{ color: '#fff' }}
            >
              <div
                className={`hamburger-line w-[1.375rem] h-[2px] bg-current transition-[transform,opacity,margin] duration-300 ease-linear [transform-origin:50%_50%] ${isOpen ? 'translate-y-[4px] rotate-45' : ''
                  } group-hover:opacity-75`}
              />
              <div
                className={`hamburger-line w-[1.375rem] h-[2px] bg-current transition-[transform,opacity,margin] duration-300 ease-linear [transform-origin:50%_50%] ${isOpen ? '-translate-y-[4px] -rotate-45' : ''
                  } group-hover:opacity-75`}
              />
            </div>

            <ThemeToggle className="-ml-1.5 mr-auto" />

            {/* Center: Contact CTA Button (Centered, compact on 320px) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ">
              <a href={sectionHref('#contact')}
                onClick={(e) => {
                  if (onContactClick) {
                    e.preventDefault();
                    onContactClick();
                  }
                }}
                className="group btn-primary !text-sm !font-bold !px-3.5 !py-3 !gap-1 inline-flex items-center justify-center">
                <span className="hidden sm:inline-flex items-center justify-center w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 overflow-hidden">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
                <span>Contact</span>
                <span className="inline-flex items-center justify-center w-4 opacity-100 translate-x-0 sm:group-hover:w-0 sm:group-hover:opacity-0 sm:group-hover:translate-x-2 transition-all duration-300 overflow-hidden shrink-0">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </a>
            </div>

            {/* Right: Logo */}
            <Link href={sectionHref('#hero')} className="inline-flex items-center min-h-11 font-mono text-sm sm:text-base font-bold text-accent -mr-1">
              anes.dev
            </Link>
          </div>

        </div>

        {/* Mobile Expandable Cards Container */}
        <div
          className={`card-nav-content md:hidden absolute inset-x-0 top-[3.75rem] max-h-[calc(100dvh-5.75rem)] overflow-y-auto overscroll-contain p-2.5 flex flex-col gap-2 justify-start z-[1] transition-opacity duration-300 ${isOpen ? 'visible pointer-events-auto opacity-100' : 'invisible pointer-events-none opacity-0'
            }`}
          aria-hidden={!isOpen}
        >
          {cardItems.map((item, idx) => (
            <a
              key={item.label}
              ref={setCardRef(idx)}
              href={item.href}
              onClick={(e) => {
                if (item.onClick) {
                  e.preventDefault();
                  item.onClick();
                }
                toggleMenu();
              }}
              className="nav-card select-none shrink-0 flex items-center justify-between p-3.5 min-h-[2.75rem] rounded-xl border border-accent bg-nav-card no-underline transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-base text-white">{item.label}</span>
                <span className="text-xs text-accent font-medium">{item.subLabel}</span>
              </div>
              <GoArrowUpRight className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Progression de lecture */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute left-0 bottom-0 w-full h-0.5 bg-accent origin-left z-[3]"
          style={{ transform: 'scaleX(0)' }}
        />
      </nav>
    </div>
  );
}