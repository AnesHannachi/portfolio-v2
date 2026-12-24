// Source unique des projets : cartes (Projects.jsx) et pages détail (ProjectDetail.jsx).
//
// Pour ajouter les photos d'un projet :
//   1. déposer les fichiers dans public/projects/
//   2. image: '/projects/esiflow.png'                 → image principale, en 16:9
//   3. previews: ['/projects/esiflow-1.png', ...]     → galerie « Aperçus »
// Sans image, une illustration provisoire s'affiche (ProjectVisual.jsx).

export const projects = [
  {
    slug: 'esiflow',
    title: 'ESIFLOW',
    role: 'UI/UX Designer & Développeur Front-End',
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
    github: 'https://github.com/AnesHannachi',
    image: null,
    previews: [],
  },
  {
    slug: 'esi-grade',
    title: 'ESI GRADE',
    role: 'Développeur Full-Stack (solo)',
    type: 'Projet personnel',
    description: 'Plateforme permettant aux étudiants ESI de calculer leurs moyennes et suivre leur progression via un dashboard avancé.',
    fullDescription: 'ESI GRADE est une application complète permettant aux étudiants de gérer leurs notes académiques. Elle offre un système de calcul automatisé des moyennes, un historique détaillé et des visualisations graphiques pour suivre la progression académique.',
    myRole: "J'ai développé l'application de bout en bout, du backend (Node.js + Express) à la base de données (MongoDB) et le frontend (Next.js), implémentant des algorithmes de calcul complexes et une interface responsive.",
    stack: ['Next.js', 'Node.js', 'Express', 'MongoDB'],
    fullStack: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'JWT Auth'],
    impact: [
      'Plus de 50 étudiants utilisant la plateforme',
      'Calcul automatisé des moyennes avec précision',
      'Dashboard personnalisé pour chaque étudiant',
    ],
    github: 'https://github.com/AnesHannachi',
    image: null,
    previews: [],
  },
  {
    slug: 'cse-bots',
    title: 'CSE EVENTS BOTS',
    role: 'Développeur (solo)',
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
    github: 'https://github.com/AnesHannachi',
    image: null,
    previews: [],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
