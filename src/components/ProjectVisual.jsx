// Image d'un projet, ou illustration provisoire tant que project.image est vide.

const label = { fontFamily: 'var(--font-nunito), sans-serif', fontWeight: 700 };

function EsiflowArt() {
  const columns = [
    { title: 'À planifier', cards: 3 },
    { title: 'En cours', cards: 2 },
    { title: 'Terminé', cards: 3 },
  ];
  return (
    <>
      <rect width="640" height="400" fill="var(--btn)" />
      <rect x="70" y="56" width="640" height="400" rx="18" fill="#fff" />
      <path d="M70 74a18 18 0 0 1 18-18h92v344H70z" fill="#05050f" />
      {[62, 50, 66, 44].map((width, i) => (
        <rect key={width} x="92" y={100 + i * 36} width={width} height="10" rx="5" fill={i ? '#4b4e66' : '#b9c6ff'} />
      ))}
      {columns.map(({ title, cards }, c) => {
        const x = 206 + c * 146;
        return (
          <g key={title}>
            <text x={x} y="104" fontSize="16" fill="#05050f" style={label}>{title}</text>
            {Array.from({ length: cards }, (_, r) => {
              const active = c === 1 && r === 0;
              return (
                <g key={r}>
                  <rect x={x} y={120 + r * 88} width="130" height="76" rx="10" fill={active ? 'var(--btn)' : '#e4e9fb'} />
                  <rect x={x + 14} y={138 + r * 88} width="76" height="9" rx="4" fill={active ? '#fff' : '#05050f'} />
                  <rect x={x + 14} y={158 + r * 88} width="50" height="8" rx="4" fill={active ? '#b9c6ff' : '#8b91a8'} />
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function EsiGradeArt() {
  const bars = [120, 170, 145, 215, 195, 265];
  return (
    <>
      <rect width="640" height="400" fill="#b9c6ff" />
      {bars.map((height, i) => (
        <rect key={height} x={70 + i * 88} y={400 - height} width="62" height={height + 20} rx="12" fill={i === bars.length - 1 ? 'var(--btn)' : '#fff'} />
      ))}
      <path d="M101 236 189 186 277 211 365 141 453 161 541 91" fill="none" stroke="#05050f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="541" cy="91" r="13" fill="#05050f" />
      <text x="70" y="78" fontSize="26" fill="#05050f" style={label}>Ma progression</text>
    </>
  );
}

function CseBotsArt() {
  const events = [
    { name: 'DataHack', x: 196, width: 126 },
    { name: 'InnovDigitale', x: 334, width: 154 },
    { name: 'CCC', x: 500, width: 80 },
  ];
  return (
    <>
      <rect width="640" height="400" fill="#f3f5fc" />
      <rect x="60" y="52" width="350" height="74" rx="37" fill="#fff" stroke="#cfd4e6" strokeWidth="2" />
      <text x="94" y="97" fontSize="23" fill="#05050f" style={label}>Comment je m&apos;inscris ?</text>
      <rect x="196" y="146" width="384" height="112" rx="37" fill="var(--btn)" />
      <text x="230" y="194" fontSize="23" fill="#fff" style={label}>Choisissez votre événement,</text>
      <text x="230" y="226" fontSize="23" fill="#fff" style={label}>je m&apos;occupe du reste.</text>
      {events.map(({ name, x, width }) => (
        <g key={name}>
          <rect x={x} y="280" width={width} height="54" rx="27" fill="#05050f" />
          <text x={x + width / 2} y="314" textAnchor="middle" fontSize="19" fill="#fff" style={label}>{name}</text>
        </g>
      ))}
    </>
  );
}

function RefactoringSwarmArt() {
  const agents = [
    { name: 'Analyseur', x: 320, y: 112, fill: '#fff', color: '#05050f' },
    { name: 'Refactoriseur', x: 496, y: 270, fill: '#05050f', color: '#fff' },
    { name: 'Testeur', x: 144, y: 270, fill: '#b9c6ff', color: '#05050f' },
  ];
  return (
    <>
      <rect width="640" height="400" fill="var(--deep)" />
      <path d="M320 112 144 280H496z" fill="none" stroke="#b9c6ff" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      {agents.map(({ name, x, y, fill, color }) => (
        <g key={name}>
          <circle cx={x} cy={y} r="74" fill={fill} />
          <text x={x} y={y + 7} textAnchor="middle" fontSize="19" fill={color} style={label}>{name}</text>
        </g>
      ))}
    </>
  );
}

const illustrations = {
  'esiflow': EsiflowArt,
  'esi-grade': EsiGradeArt,
  'cse-bots': CseBotsArt,
  'refactoring-swarm': RefactoringSwarmArt,
};

export default function ProjectVisual({ project, className = '' }) {
  if (project.image) {
    return <img src={project.image} alt={`Interface de ${project.title}`} className={`w-full h-full object-cover object-top ${className}`} />;
  }

  const Illustration = illustrations[project.slug];
  if (!Illustration) return null;

  return (
    <>
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`w-full h-full ${className}`}>
        <Illustration />
      </svg>
      <span className="absolute left-3 bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#05050f] text-[#e2e8f0] text-xs">
        Illustration provisoire
      </span>
    </>
  );
}
