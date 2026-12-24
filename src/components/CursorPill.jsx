'use client';

import { useEffect, useRef, useState } from 'react';

// Pastille « Voir » qui suit la souris au-dessus des éléments [data-visuel]
export default function CursorPill() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hide = () => setVisible(false);
    const handlePointerMove = (e) => {
      const over = e.pointerType === 'mouse' && Boolean(e.target.closest?.('[data-visuel]'));
      setVisible(over);
      if (over && ref.current) ref.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    };
    document.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', hide);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`fixed left-0 top-0 z-40 w-[84px] h-[84px] -ml-[42px] -mt-[42px] grid place-items-center rounded-full bg-[#05050f] border-2 border-white text-white font-bold pointer-events-none transition-[scale] duration-300 ${visible ? 'scale-100' : 'scale-0'}`}
    >
      Voir
    </div>
  );
}
