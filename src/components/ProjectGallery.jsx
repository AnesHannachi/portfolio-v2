'use client';

import { useState } from 'react';

/**
 * Galerie « Aperçus » d'une page détail.
 * groups : [{ label, images, phone }], un onglet par groupe (aucun onglet s'il n'y en a qu'un).
 * phone : captures verticales de téléphone. onZoom(src, phone) ouvre l'image en grand.
 */
export default function ProjectGallery({ title, groups, onZoom }) {
  const [open, setOpen] = useState(0);
  const { label, images, phone = false } = groups[open];

  return (
    <>
      {groups.length > 1 && (
        <div role="group" aria-label="Choisir les aperçus" className="inline-flex flex-wrap gap-1 p-1 mb-4 rounded-lg bg-[#0f0f1a]">
          {groups.map((group, i) => (
            <button
              key={group.label}
              type="button"
              aria-pressed={i === open}
              onClick={() => setOpen(i)}
              className={`min-h-11 px-3 sm:px-4 rounded-md text-sm sm:text-base font-semibold cursor-pointer transition-colors duration-200 ${
                i === open ? 'bg-btn text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-4 ${phone ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onZoom(src, phone)}
            aria-label={`Agrandir l'aperçu ${i + 1} (${label})`}
            className={`block w-full overflow-hidden bg-[#0f0f23] border-[#1e1e3f] cursor-zoom-in transition-colors duration-200 hover:border-accent ${
              phone ? 'aspect-[390/844] border-4 rounded-[20px]' : 'aspect-video border rounded-lg'
            }`}
          >
            <img src={src} alt={`${title}, aperçu ${i + 1} (${label})`} loading="lazy" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </>
  );
}
