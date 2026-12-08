export const PROJECTS = [
  {
    id: 'todo-collaboratif',
    index: '01',
    title: 'Todo Collaboratif',
    category: 'Sécurité & Architecture Fullstack',
    image: '/src/assets/images/project_todo_collaboratif_1796748599939.jpg',
    imageAlt:
      "Illustration architecturale du projet Todo Collaboratif illustrant la chaîne d'authentification JWT RS256 et la synchronisation des tâches",
    description:
      'API REST sécurisée de gestion collaborative de tâches permettant de gérer les utilisateurs, les listes et le partage par permissions.',
    features: [
      'Authentification JWT signée en RS256.',
      'Rotation des refresh tokens.',
      'Détection des attaques de rejeu (replay attacks).',
      'Gestion collaborative des tâches.',
      'Interface Angular avec Signals et intercepteurs JWT.',
      "Module d'administration.",
    ],
    technologies: [
      'Spring Boot',
      'Spring Security',
      'JWT/RS256',
      'PostgreSQL',
      'Docker',
      'Angular',
    ],
    githubUrl: 'https://github.com/Thiordev221/api-todo-collaborative',
    architectureSummary: [
      { label: 'Signature', value: 'Asymétrique RS256' },
      { label: 'Protection', value: 'Anti-rejeu & Rotation' },
      { label: 'Client', value: 'Angular Signals' },
    ],
  },
  {
    id: 'rendez-vous-medicaux',
    index: '02',
    title: 'Système de Gestion de Rendez-vous Médicaux',
    category: 'Application Fullstack & Tests Unitaires',
    image: '/src/assets/images/project_rdv_medicaux_1796748601347.jpg',
    imageAlt:
      'Illustration technique du Système de Gestion de Rendez-vous Médicaux montrant la matrice horaire et la détection de conflits',
    description:
      'Application web fullstack permettant la gestion des patients, des médecins et des rendez-vous médicaux.',
    features: [
      'Gestion des patients et des médecins.',
      'Gestion des rendez-vous.',
      'Détection automatique des conflits de créneaux.',
      'Architecture en couches.',
      'Pattern DTO.',
      'Gestion centralisée des exceptions.',
      'Plus de 27 tests unitaires.',
    ],
    technologies: [
      'Spring Boot',
      'Bootstrap',
      'MapStruct',
      'PostgreSQL',
      'Docker',
    ],
    githubUrl: 'https://github.com/Thiordev221/gestion_des_rendezvous_medicaux',
    architectureSummary: [
      { label: 'Fiabilité', value: '27+ Tests Unitaires' },
      { label: 'Mapping', value: 'DTO via MapStruct' },
      { label: 'Logique', value: 'Détection de conflits' },
    ],
  },
  {
    id: 'gestion-bibliotheque',
    index: '03',
    title: 'API de Gestion de Bibliothèque',
    category: 'API REST & Persistance JPA',
    image: '/src/assets/images/project_biblio_api_1796748601058.jpg',
    imageAlt:
      "Illustration isométrique de l'API de Gestion de Bibliothèque représentant l'indexation des ouvrages et le suivi des emprunts",
    description:
      "API REST de gestion d'une bibliothèque permettant de gérer les livres, les auteurs, les adhérents et les emprunts.",
    features: [
      'Gestion des livres et des auteurs.',
      'Gestion des adhérents.',
      'Gestion des emprunts.',
      'Suivi automatique des statuts : EN_COURS, RENDU, EN_RETARD.',
      'Architecture en couches.',
      'Documentation Swagger.',
      'Déploiement sur Render.',
    ],
    technologies: [
      'Spring Boot',
      'Spring Data JPA',
      'MapStruct',
      'PostgreSQL',
      'Docker',
    ],
    githubUrl: 'https://github.com/Thiordev221/api_gestion_bibliotheque',
    architectureSummary: [
      { label: 'Cycle emprunt', value: 'EN_COURS / RENDU / EN_RETARD' },
      { label: 'Contrat API', value: 'Swagger / OpenAPI' },
      { label: 'Hébergement', value: 'Docker & Render' },
    ],
  },
];
