// Source unique des projets : classeur (Projects.jsx), page « Tous les projets » (AllProjects.jsx)
// et pages détail (ProjectDetail.jsx). Un champ null ou vide est simplement masqué sur le site.
//
// Pour ajouter les photos d'un projet :
//   1. déposer les fichiers dans public/projects/
//   2. image: '/projects/esiflow.png'                 → image principale, en 16:9
//   3. previews: [{ label: 'Ordinateur', images: ['/projects/esiflow-1.png', ...] }]
//      → galerie « Aperçus », un onglet par groupe ; phone: true pour des captures de téléphone
// Sans image, une illustration dessinée s'affiche (ProjectVisual.jsx).

export const projects = [
  {
    slug: 'esiflow',
    title: 'ESIFLOW',
    role: 'UI/UX Designer & Développeur Front-End',
    category: 'Web',
    type: "Projet d'équipe",
    description: "Plateforme web pour optimiser la gestion des équipements et des opérations de maintenance à l'ESI.",
    fullDescription: "ESIFLOW est une plateforme web développée pour centraliser et simplifier la gestion des équipements et des opérations de maintenance au sein de l'école. Elle permet aux administrateurs de suivre l'état des équipements, de planifier les maintenances et d'améliorer les workflows organisationnels.",
    myRole: "J'ai conçu l'interface utilisateur en mettant l'accent sur l'accessibilité et l'expérience utilisateur, puis j'ai développé les composants React et intégré la logique frontend pour garantir une expérience fluide.",
    stack: ['Next.js', 'React.js', 'Tailwind CSS'],
    fullStack: ['Next.js', 'React.js', 'Tailwind CSS', 'API REST'],
    impact: [
      "Interface intuitive réduisant le temps d'apprentissage des utilisateurs",
      "Amélioration de 30% de l'efficacité des workflows de maintenance",
      'Tableau de bord en temps réel pour le suivi des équipements',
    ],
    github: 'https://github.com/AnesHannachi/esi_flow_front',
    demo: 'https://esi-flow.vercel.app', // site en ligne, facultatif
    image: '/projects/esiflow.webp',
    previews: [
      {
        label: 'Mode clair',
        images: [
          '/projects/esiflow-connexion.webp',
          '/projects/esiflow-tableau-de-bord.webp',
          '/projects/esiflow-demandes.webp',
          '/projects/esiflow-parametres.webp',
        ],
      },
      {
        label: 'Mode sombre',
        images: [
          '/projects/esiflow-connexion-sombre.webp',
          '/projects/esiflow-taches.webp',
          '/projects/esiflow-demande.webp',
          '/projects/esiflow-notifications.webp',
        ],
      },
      {
        label: 'Mobile',
        phone: true,
        images: [
          '/projects/esiflow-mobile-accueil.webp',
          '/projects/esiflow-mobile-connexion.webp',
          '/projects/esiflow-mobile-accueil-sombre.webp',
          '/projects/esiflow-mobile-connexion-sombre.webp',
        ],
      },
    ],
  },
  {
    slug: 'esi-grade',
    title: 'ESI GRADE',
    role: 'Développeur Front-End (solo)',
    category: 'Web',
    type: 'Projet personnel',
    description: "Calculateur de moyennes pour les étudiants de l'ESI : par module, par UE et par semestre, avec graphiques et export.",
    fullDescription: "ESI GRADE permet aux étudiants de l'ESI de calculer leurs moyennes selon le programme officiel, de la 1CP à la 1CS. On choisit son semestre, on saisit ses notes, puis on obtient sa moyenne générale, les UE validées et des graphiques. Les notes restent dans le navigateur : elles ne sont jamais envoyées.",
    myRole: "J'ai conçu et développé l'application seul : l'interface en mode sombre et clair, le calcul des moyennes et des UE, la validation des notes, les graphiques et l'export des résultats.",
    stack: ['Next.js', 'React.js', 'Tailwind CSS'],
    fullStack: ['Next.js', 'React.js', 'Tailwind CSS', 'JavaScript'],
    impact: [
      'Calcul automatique des moyennes par module, par UE et par semestre',
      "Sauvegarde automatique des notes sur l'appareil",
      'Export des résultats en PDF et en Excel',
      'Utilisable sur téléphone comme sur ordinateur',
    ],
    github: 'https://github.com/AnesHannachi/esi-grade',
    image: '/projects/esi-grade.webp',
    previews: [
      {
        label: 'Mode sombre',
        images: [
          '/projects/esi-grade-niveau.webp',
          '/projects/esi-grade-notes.webp',
          '/projects/esi-grade-resultats.webp',
          '/projects/esi-grade-graphiques.webp',
        ],
      },
      {
        label: 'Mode clair',
        images: [
          '/projects/esi-grade-clair-accueil.webp',
          '/projects/esi-grade-clair-notes.webp',
          '/projects/esi-grade-clair-resultats.webp',
          '/projects/esi-grade-clair-graphiques.webp',
        ],
      },
      {
        label: 'Mobile',
        phone: true,
        images: [
          '/projects/esi-grade-mobile-accueil.webp',
          '/projects/esi-grade-mobile-notes.webp',
          '/projects/esi-grade-mobile-resultats.webp',
          '/projects/esi-grade-mobile-resultats-clair.webp',
        ],
      },
    ],
  },
  {
    slug: 'cse-bots',
    title: 'CSE EVENTS BOTS',
    role: 'Développeur (solo)',
    category: 'IA & bots',
    type: 'Projet personnel',
    description: 'Chatbots pour les événements du CSE (DataHack, InnovDigitale, CCC) pour guider les participants et automatiser les flux de travail.',
    fullDescription: 'Ensemble de chatbots intelligents développés pour automatiser la gestion des événements du Club Scientifique. Ces bots guident les participants, répondent aux questions fréquentes et collectent les inscriptions.',
    myRole: "J'ai conçu et développé les architectures des bots, implémenté la logique de conversation et créé des intégrations avec les systèmes d'enregistrement.",
    stack: ['Python', 'JavaScript', 'APIs'],
    fullStack: ['Python', 'JavaScript', 'Discord API', 'Telegram API'],
    impact: [
      "Automatisation complète du processus d'inscription pour 3 événements",
      'Support utilisateur 24/7 via les bots',
      "Amélioration significative de l'expérience participant",
    ],
    github: 'https://github.com/AnesHannachi',
    image: null,
    previews: [],
  },
  {
    slug: 'refactoring-swarm',
    title: 'THE REFACTORING SWARM',
    role: 'Développeur des fonctions agents',
    category: 'IA & bots',
    type: 'Projet académique',
    description: 'Architecture multi-agents IA basée sur des LLMs capable de réparer et maintenir du code de manière autonome.',
    fullDescription: 'The Refactoring Swarm est un système innovant utilisant une architecture multi-agents IA. Chaque agent spécialisé (analyseur, refactoriseur, testeur) travaille ensemble pour améliorer et maintenir du code source de manière autonome.',
    myRole: "J'ai développé les fonctions d'orchestration des agents, implémenté la logique de communication inter-agents et créé les pipelines d'analyse de code avec LangChain et LangGraph.",
    stack: ['Python', 'LangChain', 'LangGraph', 'LLM APIs'],
    fullStack: ['Python', 'LangChain', 'LangGraph', 'Claude API', 'GPT-4'],
    impact: [
      "Prototype fonctionnel d'un système multi-agents autonome",
      'Analyse et refactorisation automatisée de 1000+ lignes de code',
      'Démonstration réussie lors de présentations académiques',
    ],
    github: 'https://github.com/RootAccessX/refactoring-swarm-equipe-19',
    image: null,
    previews: [],
  },
  {
    slug: 'medtranslate-nlp',
    title: 'MEDTRANSLATE NLP',
    role: null,
    category: 'IA & bots',
    type: null,
    description: 'Microservice de traduction médicale en Python et FastAPI, qui préserve les dosages, les dates et les termes médicaux.',
    fullDescription: "MedTranslate est un microservice de traduction médicale intégré à une application mobile de santé, qui permet le partage sécurisé de dossiers via QR Code. Il s'appuie sur le modèle NLLB-200 pour traduire du texte, des données structurées et des profils médicaux, sans modifier les dosages, les dates ni les codes ICD-10.",
    myRole: null,
    stack: ['Python', 'FastAPI', 'NLLB-200'],
    fullStack: ['Python', 'FastAPI', 'NLLB-200', 'Transformers', 'Pytest'],
    impact: [],
    github: 'https://github.com/AnesHannachi/medtranslate-service-NLP',
    image: null,
    previews: [],
  },
  {
    slug: 'medextraction-ocr',
    title: 'MEDEXTRACTION OCR',
    role: null,
    category: 'IA & bots',
    type: null,
    description: "Projet d'OCR qui extrait le texte de documents médicaux scannés.",
    fullDescription: "MedExtraction est un projet d'OCR (reconnaissance de caractères) qui extrait le texte de documents médicaux scannés.",
    myRole: null,
    stack: [],
    fullStack: [],
    impact: [],
    github: null,
    image: null,
    previews: [],
  },
  {
    slug: 'datahack-2',
    title: 'DATAHACK 2',
    role: 'Développeur Front-End',
    category: 'Web',
    type: "Projet d'équipe",
    description: "Participation à la création du site web de DataHack 2, un datathon du Club Scientifique de l'ESI (CSE).",
    fullDescription: "Site web de DataHack 2, un datathon de trois jours organisé par le Club Scientifique de l'ESI (CSE) en février 2025. Il présente l'événement, les ateliers, les mentors, le programme et les partenaires, avec une FAQ et un formulaire d'inscription en plusieurs étapes.",
    myRole: "Au sein de l'équipe du club, j'ai développé l'écran de confirmation d'inscription, affiché au participant à la fin du formulaire.",
    stack: ['Next.js', 'React.js', 'Tailwind CSS'],
    fullStack: ['Next.js', 'React.js', 'Tailwind CSS', 'JavaScript'],
    impact: [],
    github: 'https://github.com/ScientificClubofESI/datahack_2.0-website',
    demo: 'https://datahack-2k25.cse.club',
    image: '/projects/datahack.webp',
    previews: [
      {
        label: 'Ordinateur',
        images: [
          '/projects/datahack-inscription.webp',
          '/projects/datahack-agenda.webp',
          '/projects/datahack-faq.webp',
        ],
      },
      {
        label: 'Mobile',
        phone: true,
        images: [
          '/projects/datahack-mobile-accueil.webp',
          '/projects/datahack-mobile-agenda.webp',
          '/projects/datahack-mobile-faq.webp',
          '/projects/datahack-mobile-inscription.webp',
        ],
      },
    ],
  },
  {
    slug: 'portfolio',
    title: 'PORTFOLIO',
    role: 'UI/UX Designer & Développeur Front-End',
    category: 'Web',
    type: 'Projet personnel',
    description: 'Le site que vous visitez : mon portfolio interactif, avec classeur de projets, recherche et couleur au choix.',
    fullDescription: "Ce site est mon portfolio personnel. Il présente mes projets dans un classeur dont les pages se tournent, avec une recherche par nom, techno ou mot-clé. Mon parcours prend la forme d'un historique Git, les logos des compétences s'affichent dans leurs vraies couleurs, et le visiteur peut changer la couleur du site dès l'accueil.",
    myRole: "J'ai imaginé et développé le site : la structure des pages, les composants React, les animations et l'adaptation aux téléphones. Une fenêtre de contact montre aussi le message en direct avant de l'ouvrir dans Gmail.",
    stack: ['Next.js', 'React.js', 'Tailwind CSS'],
    fullStack: ['Next.js', 'React.js', 'Tailwind CSS', 'JavaScript', 'GSAP'],
    impact: [
      "Affichage adapté du téléphone au grand écran",
      "Recherche instantanée parmi tous les projets, avec ou sans accents",
      "Animations réduites pour les visiteurs qui le demandent dans leur système",
    ],
    github: 'https://github.com/AnesHannachi/portfolio-v2',
    image: '/projects/portfolio.webp',
    previews: [
      {
        label: 'Ordinateur',
        images: [
          '/projects/portfolio-classeur.webp',
          '/projects/portfolio-a-propos.webp',
          '/projects/portfolio-parcours.webp',
          '/projects/portfolio-contact.webp',
        ],
      },
      {
        label: 'Mobile',
        phone: true,
        images: [
          '/projects/portfolio-mobile-accueil.webp',
          '/projects/portfolio-mobile-classeur.webp',
          '/projects/portfolio-mobile-parcours.webp',
          '/projects/portfolio-mobile-contact.webp',
        ],
      },
    ],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);

// Vue à retrouver en revenant d'une page détail (en mémoire, remise à zéro au rechargement)
export const projectsView = { from: '/', open: null, query: '' };

const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const toWords = (text) => normalize(text).split(/[^a-z0-9]+/).filter(Boolean);

// Chaque mot cherché doit apparaître dans le titre, ou commencer un mot des autres champs
// (sinon « git » trouverait « InnovDigitale »).
export function searchProjects(query) {
  const terms = toWords(query);
  if (!terms.length) return query.trim() ? [] : projects;

  return projects.filter((project) => {
    const title = normalize(project.title);
    const words = toWords([project.category, project.type, project.description, ...project.stack, ...project.fullStack].filter(Boolean).join(' '));
    return terms.every((term) => title.includes(term) || words.some((word) => word.startsWith(term)));
  });
}
