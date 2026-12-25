'use client';

import { useRef } from 'react';
import { Search, X } from 'lucide-react';

// Champ de recherche partagé par le classeur et la page « Tous les projets »
export default function ProjectSearch({ query, onChange, count, inputRef }) {
  const ownRef = useRef(null);
  const ref = inputRef ?? ownRef;

  const clear = () => {
    onChange('');
    ref.current.focus();
  };

  return (
    <>
      <div className="relative w-full md:w-[min(28.75rem,48%)]">
        <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9aa1b1] pointer-events-none" />
        <input
          ref={ref}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape' && query) clear(); }}
          autoComplete="off"
          aria-label="Chercher un projet"
          placeholder="Nom, techno ou mot-clé"
          className="w-full h-[3.25rem] px-12 rounded-[0.625rem] border-2 border-[#3a3a50] bg-[#0b0b14] text-white text-base placeholder:text-[#9298a8] outline-none! focus:border-accent transition-colors duration-200"
        />
        {query && (
          <button
            type="button"
            onClick={clear}
            aria-label="Effacer la recherche"
            className="absolute right-1 top-1 w-11 h-11 grid place-items-center text-[#b4bac7] cursor-pointer hover:text-white"
          >
            <X aria-hidden="true" className="w-5 h-5" />
          </button>
        )}
      </div>
      <p role="status" className="font-semibold text-[#a3aab8]">
        {count ? `${count} projet${count > 1 ? 's' : ''}` : 'Aucun résultat'}
      </p>
    </>
  );
}
