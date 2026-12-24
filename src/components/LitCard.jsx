'use client';

// Carte dont le contour s'allume là où passe le curseur (styles : .lit dans globals.css)
export default function LitCard({ className = '', children, ...props }) {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className={`lit glass rounded-2xl ${className}`} onPointerMove={handlePointerMove} {...props}>
      {children}
    </div>
  );
}
