// Image d'un projet, ou illustration dessinée si project.image est vide.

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

// Drapeaux dessinés en 60 × 40, coins arrondis et contour blanc
function Flag({ x, y, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <svg width="66" height="44" viewBox="0 0 60 40">{children}</svg>
      <rect width="66" height="44" rx="7" fill="none" stroke="#fff" strokeWidth="6" />
      <rect x="-3" y="-3" width="72" height="50" rx="10" fill="none" stroke="#cfd4e6" />
    </g>
  );
}

function SpainFlag(props) {
  return (
    <Flag {...props}>
      <rect width="60" height="40" fill="#AA151B" />
      <rect y="10" width="60" height="20" fill="#F1BF00" />
    </Flag>
  );
}

function UkFlag(props) {
  return (
    <Flag {...props}>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
    </Flag>
  );
}

function MedTranslateArt() {
  return (
    <>
      <rect width="640" height="400" fill="#b9c6ff" />
      <rect x="56" y="62" width="400" height="118" rx="24" fill="#fff" />
      <text x="86" y="106" fontSize="17" fill="#535b70" style={label}>Espagnol</text>
      <text x="86" y="146" fontSize="25" fill="#05050f" style={label}>Hipertensión arterial</text>
      <SpainFlag x={362} y={99} />
      <rect x="184" y="220" width="400" height="118" rx="24" fill="var(--btn)" />
      <text x="214" y="264" fontSize="17" fill="#fff" style={label}>Anglais</text>
      <text x="214" y="304" fontSize="25" fill="#fff" style={label}>Arterial hypertension</text>
      <UkFlag x={490} y={257} />
      <path d="M118 212v64h42m-14-16 16 16-16 16" fill="none" stroke="#05050f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function MedExtractionArt() {
  return (
    <>
      <rect width="640" height="400" fill="var(--deep)" />
      <rect x="196" y="44" width="248" height="312" rx="16" fill="#fff" />
      <path d="M232 84h22m-11-11v22" stroke="var(--btn)" strokeWidth="8" strokeLinecap="round" />
      {[96, 176, 150, 176, 120, 164].map((width, i) => (
        <rect key={i} x={i ? 232 : 280} y={i ? 98 + i * 36 : 78} width={width} height="12" rx="6" fill={i === 2 || i === 3 ? 'var(--btn)' : '#c3c9da'} />
      ))}
      <path d="M150 84V32h52M490 84V32h-52M150 316v52h52M490 316v52h-52" fill="none" stroke="#b9c6ff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M130 224h380" stroke="#05050f" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function DataHackArt() {
  return (
    <>
      <rect width="640" height="400" fill="var(--btn)" />
      <rect x="76" y="58" width="488" height="360" rx="18" fill="#fff" />
      <path d="M76 76a18 18 0 0 1 18-18h452a18 18 0 0 1 18 18v28H76z" fill="#05050f" />
      {[102, 124, 146].map((x) => <circle key={x} cx={x} cy="81" r="6" fill="#b9c6ff" />)}
      <text x="320" y="216" textAnchor="middle" fontSize="54" fill="#05050f" style={label}>DataHack 2</text>
      <rect x="200" y="244" width="240" height="11" rx="5" fill="#c3c9da" />
      <rect x="244" y="282" width="152" height="46" rx="10" fill="var(--btn)" />
      <rect x="282" y="300" width="76" height="10" rx="5" fill="#fff" />
    </>
  );
}

const illustrations = {
  'esiflow': EsiflowArt,
  'esi-grade': EsiGradeArt,
  'cse-bots': CseBotsArt,
  'refactoring-swarm': RefactoringSwarmArt,
  'medtranslate-nlp': MedTranslateArt,
  'medextraction-ocr': MedExtractionArt,
  'datahack-2': DataHackArt,
};

export default function ProjectVisual({ project, className = '' }) {
  if (project.image) {
    return <img src={project.image} alt={`Interface de ${project.title}`} className={`w-full h-full object-cover object-top ${className}`} />;
  }

  const Illustration = illustrations[project.slug];
  if (!Illustration) return null;

  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`w-full h-full ${className}`}>
      <Illustration />
    </svg>
  );
}
