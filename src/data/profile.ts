export type TimelineCategory =
  | "Formation"
  | "Infra & VMs"
  | "C++ & Systèmes"
  | "Game Dev"
  | "Esport";

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export interface CoreDomain {
  id: "cpp" | "gamedev" | "web";
  label: string;
  shortLabel: string;
  stack: string[];
  summary: string;
}

export interface SkillItem {
  name: string;
  context: string;
  primary?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  year: string;
  title: string;
  context: string;
  category: TimelineCategory;
  summary: string;
  details: string[];
  technologies: string[];
  relatedProjectSlugs?: string[];
}

export interface Profile {
  name: string;
  alias: string;
  role: string;
  school: string;
  location: string;
  heroSummary: string;
  aboutSummary: string;
  githubUsername: string;
  githubUrl: string;
  domains: CoreDomain[];
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  timeline: TimelineEntry[];
}

export const TIMELINE_FILTERS: readonly ("Tout" | TimelineCategory)[] = [
  "Tout",
  "Formation",
  "Infra & VMs",
  "C++ & Systèmes",
  "Game Dev",
  "Esport",
] as const;

export const profile: Profile = {
  name: "Logan Fornier",
  alias: "EL_IKO",
  role: "1re année Bachelor Développeur Informatique (G.Tech)",
  school: "Gaming Campus Lyon",
  location: "Lyon, France",
  heroSummary:
    "Étudiant en informatique à Gaming Campus Lyon (G.Tech). Je développe des programmes et jeux en C++ (BMP-Modifier, Console RPG, Morpion N×N, bot Discord D++), j'administre des VMs de serveurs de jeu et je mène un projet sous Roblox Studio.",
  aboutSummary:
    "De la création et du déploiement de machines virtuelles pour serveurs de jeu (FiveM, Garry's Mod) dès 2019 au Baccalauréat technologique STI2D obtenu avec mention en juin 2026, j'ai intégré la 1re année de Bachelor Développeur Informatique (G.Tech) à Gaming Campus Lyon. En parallèle, je code en C++ (BMP-Modifier, Windows Console RPG, Morpion N×N, bot Discord D++), je développe une structure esport et je pilote un jeu sous Roblox Studio.",
  githubUsername: "Logan-FORNIER",
  githubUrl: "https://github.com/Logan-FORNIER",
  domains: [
    {
      id: "cpp",
      label: "C++ & Systèmes",
      shortLabel: "C++ / Bas niveau",
      stack: ["C++20 / 23", "D++", "BMP-Modifier", "Morpion N×N"],
      summary:
        "Manipulation de fichiers binaires BMP, gestion mémoire, programmes console et bots Discord natifs en C++.",
    },
    {
      id: "gamedev",
      label: "Game Dev",
      shortLabel: "Roblox Studio",
      stack: ["Roblox Studio", "Game Design", "Intégration", "Tests"],
      summary:
        "Conception, intégration, tests et publication du jeu The Maze sous Roblox Studio (scripts Luau assistés par IA).",
    },
    {
      id: "web",
      label: "Infra & Outils",
      shortLabel: "VMs / Git / VS 2026",
      stack: ["VMs FiveM & GMod", "Git", "GitHub", "Visual Studio 2026"],
      summary:
        "Déploiement de machines virtuelles pour serveurs de jeu, versionnage de code et compilation C++.",
    },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "Logan-FORNIER",
      href: "https://github.com/Logan-FORNIER",
    },
  ],
  skillGroups: [
    {
      id: "languages",
      title: "Langages et algorithmique",
      items: [
        {
          name: "C++ (20 / 23)",
          context: "BMP-Modifier, Console RPG, Morpion N×N, bot Discord D++",
          primary: true,
        },
        {
          name: "POO C++",
          context: "Classes abstraites, polymorphisme, std::unique_ptr, états (Console RPG)",
          primary: true,
        },
        {
          name: "Bases d'algorithmique",
          context: "Morpion N×N, manipulation binaire BMP",
        },
      ],
    },
    {
      id: "engines",
      title: "Librairies et environnements jeu",
      items: [
        {
          name: "D++ (Discord C++)",
          context: "Commandes slash, embeds, événements et gestion des rôles",
          primary: true,
        },
        {
          name: "Roblox Studio",
          context: "Conception, intégration de systèmes, tests et publication (scripts assistés par IA)",
        },
      ],
    },
    {
      id: "tools",
      title: "Infrastructure et outils",
      items: [
        {
          name: "VMs & serveurs de jeu",
          context: "Création, déploiement et administration de VMs FiveM et Garry's Mod",
          primary: true,
        },
        {
          name: "Git & GitHub",
          context: "Versionnage, branches de fonctionnalités, suivi de dépôt",
        },
        {
          name: "CMake & Visual Studio 2026",
          context: "Compilation C++ et débogage",
        },
      ],
    },
  ],
  timeline: [
    {
      id: "gaming-campus-lyon",
      period: "Sept. 2026 — Mai 2027",
      year: "2026",
      title: "1re année de Bachelor Développeur Informatique (G.Tech)",
      context: "Gaming Campus Lyon",
      category: "Formation",
      summary:
        "Première année en filière G.Tech au Gaming Campus de Lyon, orientée programmation C++, développement logiciel et bases d'ingénierie du jeu vidéo.",
      details: [
        "Apprentissage et pratique du C++ sur projets concrets (BMP-Modifier, Windows Console RPG en POO, Morpion N×N).",
        "Travail en mode projet avec découpage orienté objet, gestion mémoire, versionnage Git et débogage.",
      ],
      technologies: ["C++", "POO", "Git", "Visual Studio 2026", "Algorithmique"],
      relatedProjectSlugs: ["steganographie-bmp", "windows-console-rpg", "morpion-nxn-ia", "wordle", "pfc", "plus-ou-moins"],
    },
    {
      id: "roblox-studio",
      period: "Juil. 2026 — Présent",
      year: "2026",
      title: "Conception et intégration du jeu The Maze sous Roblox Studio",
      context: "Projet Game Dev — Menu & Chapitre 1",
      category: "Game Dev",
      summary:
        "Direction, conception des mécaniques, assemblage dans Roblox Studio, tests et publication du jeu The Maze (scripts Luau réalisés avec assistance IA, hors UI/HUD).",
      details: [
        "Intégration de la place Menu (lobbies inter-serveurs) et du Chapitre 1 (labyrinthe procédural, monstre Clubfoot, puzzle Lights Out).",
        "Tests en conditions multijoueur, ajustements gameplay et mise en ligne sur Roblox.",
      ],
      technologies: ["Roblox Studio", "Game Design", "Intégration", "Tests"],
      relatedProjectSlugs: ["the-maze-roblox"],
    },
    {
      id: "bac-sti2d",
      period: "Juin 2026",
      year: "2026",
      title: "Obtention du Baccalauréat technologique STI2D (avec mention)",
      context: "Filière Sciences et Technologies de l'Industrie et du Développement Durable",
      category: "Formation",
      summary:
        "Obtention du diplôme du Baccalauréat technologique STI2D avec mention.",
      details: [
        "Bases techniques en systèmes numériques, réseaux, logique binaire et représentation des données.",
        "Réalisation et soutenance de projets techniques encadrés.",
      ],
      technologies: ["STI2D", "Systèmes numériques", "Logique binaire"],
    },
    {
      id: "discord-bots-dpp",
      period: "2025 — 2026",
      year: "2025",
      title: "Création de bots Discord avec la librairie D++",
      context: "Développement C++",
      category: "C++ & Systèmes",
      summary:
        "Création de divers bots Discord compilés en C++ à l'aide de la bibliothèque asynchrone D++.",
      details: [
        "Implémentation de commandes slash et gestion d'événements Discord en C++ natif.",
        "Compilation et liaison de la librairie D++ avec gestion de la configuration bot.",
      ],
      technologies: ["C++", "D++", "API Discord", "CMake"],
      relatedProjectSlugs: ["bots-discord-dpp"],
    },
    {
      id: "structure-esport",
      period: "12 Fév. 2025 — Présent",
      year: "2025",
      title: "Création et développement d'une structure esport",
      context: "Projet collectif & structuration",
      category: "Esport",
      summary:
        "Lancement, organisation et développement continu d'une structure esport depuis le 12 février 2025.",
      details: [
        "Mise en place de la structure, du recrutement et de la coordination des joueurs.",
        "Suivi des entraînements, de la communication interne et des outils communautaires (Discord).",
      ],
      technologies: ["Esport", "Gestion de structure", "Discord", "Organisation"],
    },
    {
      id: "vms-garrys-mod",
      period: "2024 — 2025",
      year: "2024",
      title: "Création et déploiement de VMs pour serveurs de jeu Garry's Mod",
      context: "Infrastructure & serveurs de jeu",
      category: "Infra & VMs",
      summary:
        "Mise en place, configuration et déploiement de machines virtuelles dédiées à l'hébergement de serveurs Garry's Mod.",
      details: [
        "Installation de l'environnement serveur sur machine virtuelle, ouverture des ports réseau et gestion du démarrage.",
        "Configuration des addons, des paramètres serveur et maintien en ligne.",
      ],
      technologies: ["Machines virtuelles", "Garry's Mod", "Déploiement serveur", "Réseau"],
    },
    {
      id: "vms-fivem",
      period: "2019 — 2023",
      year: "2019",
      title: "Création et déploiement de VMs pour serveurs de jeu FiveM",
      context: "Infrastructure & serveurs de jeu",
      category: "Infra & VMs",
      summary:
        "Création, administration et déploiement de machines virtuelles hébergeant des serveurs de jeu FiveM sur plusieurs années.",
      details: [
        "Déploiement de serveurs FiveM sur VMs : gestion des ressources, bases de données et configuration réseau.",
        "Maintenance quotidienne, résolution de pannes et mises à jour des scripts serveur.",
      ],
      technologies: ["Machines virtuelles", "FiveM", "Déploiement serveur", "Administration"],
    },
  ],
};
