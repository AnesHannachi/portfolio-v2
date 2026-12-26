'use client';

import { Moon, Sun } from 'lucide-react';

// Passe du mode sombre au mode clair. Le choix est gardé pour la prochaine visite (relu dans layout.js).
// L'icône et le texte dépendent du thème en CSS : ils sont justes dès le premier affichage.
export default function ThemeToggle({ className = '' }) {
  const toggle = () => {
    const root = document.documentElement;
    const isLight = root.dataset.theme !== 'light';
    if (isLight) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    } catch {
      // Stockage refusé par le navigateur : le thème change quand même pour cette visite
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`w-11 h-11 shrink-0 grid place-items-center rounded-lg text-gray-300 cursor-pointer transition-colors duration-200 hover:text-white ${className}`}
    >
      <span className="in-data-[theme=light]:hidden">
        <Sun aria-hidden="true" className="w-5 h-5" />
        <span className="sr-only">Passer au mode clair</span>
      </span>
      <span className="hidden in-data-[theme=light]:block">
        <Moon aria-hidden="true" className="w-5 h-5" />
        <span className="sr-only">Passer au mode sombre</span>
      </span>
    </button>
  );
}
