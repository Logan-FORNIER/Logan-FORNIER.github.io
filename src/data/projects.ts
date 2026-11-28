export type ProjectCategory =
  | "C++ & Systèmes"
  | "Game Dev";

export type ProjectFilterCategory = "Tous" | ProjectCategory;

export type ProjectStatus = "Terminé" | "En cours" | "Maintenu";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCodeSample {
  filename: string;
  language: string;
  caption: string;
  code: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  year: string;
  status: ProjectStatus;
  featured?: boolean;
  primaryTech: string;
  stack: string[];
  summary: string;
  context: string;
  githubUrl: string;
  externalLabel?: string;
  specs: ProjectMetric[];
  problem: string;
  solution: string;
  technicalHighlights: string[];
  codeSample?: ProjectCodeSample;
}

export const PROJECT_CATEGORIES: readonly ProjectFilterCategory[] = [
  "Tous",
  "C++ & Systèmes",
  "Game Dev",
] as const;

export const projects: Project[] = [
  {
    slug: "steganographie-bmp",
    title: "BMP-Modifier — Traitement d'images & stéganographie BMP en C++",
    shortTitle: "BMP-Modifier (C++)",
    category: "C++ & Systèmes",
    year: "2026",
    status: "Terminé",
    featured: true,
    primaryTech: "C++20",
    stack: ["C++20", "BMP 24-bit", "Windows.h", "LSB (Canal Rouge)", "CLI"],
    summary:
      "Utilitaire CLI en C++ manipulant directement les octets d'images BMP 24 bits sans librairie externe : clonage, rotation des canaux couleur, redimensionnement par plus proche voisin et stéganographie LSB sur le canal rouge.",
    context: "Projet C++ bas niveau — Gaming Campus Lyon (G.Tech)",
    githubUrl: "https://github.com/Logan-FORNIER/BMP-Modifier",
    specs: [
      { label: "Commandes CLI", value: "6 (-clone, -resize, -hide...)" },
      { label: "Format", value: "BMP 24 bits (0x4D42)" },
      { label: "Stéganographie", value: "LSB canal Rouge + '\\0'" },
      { label: "Redimensionnement", value: "Plus proche voisin" },
    ],
    problem:
      "Manipuler des fichiers images BMP 24 bits directement en mémoire (clonage, permutation de couleurs, redimensionnement et dissimulation de texte) sans dépendance externe tout en respectant l'alignement binaire 4 octets des lignes BMP.",
    solution:
      "Découpage en quatre classes C++ (CommandManager, file, Binary, FileUtils) utilisant BITMAPFILEHEADER et BITMAPINFOHEADER, gestion explicite du padding par ligne, buffers alloués en mémoire brute (BYTE*) et injection/extraction LSB bit à bit sur le canal rouge (rowPixel[x * 3 + 2]) jusqu'au terminateur '\\0'.",
    technicalHighlights: [
      "Interface ligne de commande (CommandManager) gérant 6 commandes et leurs alias courts (-help/-h, -clone/-c, -switchcolor/-sc, -hide/-hi, -show/-s, -resize/-r) avec retours ANSI colorés.",
      "Validation stricte des en-têtes BMP (bfType == 0x4D42, biBitCount == 24) et calcul du padding d'alignement 4 octets ((4 - (width * 3) % 4) % 4) sur chaque ligne.",
      "Redimensionnement (-resize) par échantillonnage au plus proche voisin avec recalcul complet de biWidth, biHeight (signe conservé), biSizeImage, bfSize et bfOffBits.",
      "Stéganographie (-hide / -show) convertissant le message + '\\0' en binaire, puis écrivant/lisant 1 bit par pixel sur le LSB du canal Rouge (ordre BGR) via masques | 0x01 et & ~0x01.",
    ],
    codeSample: {
      filename: "Binary.cpp",
      language: "cpp",
      caption: "Injection LSB sur le canal Rouge (rowPixel[x * 3 + 2]) avec gestion du padding de ligne BMP",
      code: `int bytesPerRow = width * 3;
int padding = (4 - (bytesPerRow % 4)) % 4;
int rowSize = bytesPerRow + padding;

const char* binaryMessage = this->GetBinaryMessage(hiddenMessage);
int msgBinaryLength = fu.StrLength(binaryMessage);
int bitIndex = 0;

for (int y = 0; y < height && bitIndex < msgBinaryLength; y++) {
    byte* rowPixel = pixelData + y * rowSize;

    for (int x = 0; x < width && bitIndex < msgBinaryLength; x++) {
        byte* redPixel = &rowPixel[x * 3 + 2];

        if (binaryMessage[bitIndex] == '1') {
            *redPixel = (*redPixel | 0x01);
        } else {
            *redPixel = (*redPixel & ~0x01);
        }
        bitIndex++;
    }
}`,
    },
  },
  {
    slug: "morpion-nxn-ia",
    title: "Morpion N×N progressif avec IA en C++",
    shortTitle: "Morpion N×N + IA",
    category: "C++ & Systèmes",
    year: "2026",
    status: "Terminé",
    primaryTech: "C++20",
    stack: ["C++20", "Tableau 1D", "Simulation de coup", "Console CLI"],
    summary:
      "Jeu de Morpion en console C++ dont la grille passe automatiquement de 3×3 jusqu'à 20×20 après chaque match nul, avec une IA tactique qui cherche la victoire immédiate, bloque le joueur ou joue une case libre.",
    context: "Projet C++ — Gaming Campus Lyon (G.Tech)",
    githubUrl: "https://github.com/Logan-FORNIER/Morpion-NxN",
    specs: [
      { label: "Grille", value: "3×3 jusqu'à 20×20" },
      { label: "Plateau", value: "Tableau 1D int[400]" },
      { label: "Logique IA", value: "Gagner > Bloquer > Aléa" },
      { label: "Progression", value: "+1 taille par match nul" },
    ],
    problem:
      "Généraliser un Morpion en console pour supporter des grilles évolutives jusqu'à 20×20, vérifier dynamiquement les alignements complets et permettre à l'IA de réagir aux menaces sans ralentir sur les grandes dimensions.",
    solution:
      "Représentation du plateau dans un tableau 1D de 400 entiers indexé par (row * size + col), fonction checkWin générique sur toutes les lignes, colonnes et diagonales, et IA qui simule chaque case libre en place pour détecter une victoire immédiate ou un blocage nécessaire.",
    technicalHighlights: [
      "Progression automatique de la difficulté : la partie démarre en 3×3 et incrémente currentSize à chaque match nul jusqu'à la limite de 20×20.",
      "Vérification générique checkWin(tab, size, symbol) couvrant dynamiquement toutes les lignes, toutes les colonnes et les deux diagonales quelle que soit la taille courante.",
      "Décision IA en une passe sur les cases libres : simule -2 (coup gagnant) puis -1 (coup à bloquer), restaure la case, puis choisit par priorité winningIndex > blockingIndex > case libre aléatoire.",
      "Saisie sécurisée via AskNumber(min, max) avec nettoyage du flux cin (cin.clear / cin.ignore) et contrôle des cases déjà occupées.",
    ],
    codeSample: {
      filename: "main.cpp",
      language: "cpp",
      caption: "Logique de décision de l'IA : test d'un coup gagnant, détection d'un blocage, puis repli aléatoire",
      code: `int winningIndex = -1;
int blockingIndex = -1;
int freeCells[400];
int freeCount = 0;

for (int i = 0; i < N; i++) {
    if (tab[i] > 0) {
        int originalVal = tab[i];

        tab[i] = -2;
        if (checkWin(tab, currentSize, -2)) {
            winningIndex = i;
        }

        tab[i] = -1;
        if (checkWin(tab, currentSize, -1)) {
            blockingIndex = i;
        }

        tab[i] = originalVal;
        freeCells[freeCount++] = i;
    }
}

if (winningIndex != -1) {
    index = winningIndex;
} else if (blockingIndex != -1) {
    index = blockingIndex;
} else if (freeCount > 0) {
    index = freeCells[rand() % freeCount];
}`,
    },
  },
  {
    slug: "plus-ou-moins",
    title: "Plus ou Moins — Jeu console modulaire en C++",
    shortTitle: "Plus ou Moins (C++)",
    category: "C++ & Systèmes",
    year: "2026",
    status: "Terminé",
    primaryTech: "C++20",
    stack: ["C++20", "POO (Managers)", "static constexpr", "Validation cin", "conio.h"],
    summary:
      "Jeu console du Plus ou Moins développé en C++ avec séparation des responsabilités en trois classes (GameManager, NumberManager, InputManager) : menu persistant au clavier, validation robuste de std::cin, tirage inclusif [0, 100] et limite de 10 essais.",
    context: "Projet C++ — Architecture modulaire (Visual Studio 2026)",
    githubUrl: "https://github.com/Logan-FORNIER/PlusOuMoins",
    specs: [
      { label: "Architecture", value: "3 Managers C++" },
      { label: "Intervalle", value: "[0, 100] inclusif" },
      { label: "Essais max", value: "constexpr maxRound = 10" },
      { label: "Saisie", value: "Boucle cin + _getch()" },
    ],
    problem:
      "Structurer un jeu console proprement en C++ orienté objet en séparant la boucle de jeu, la génération/validation des entrées numériques et la capture des touches clavier plutôt que de tout regrouper dans main().",
    solution:
      "Découpage en trois classes dédiées : GameManager gère le menu persistant (Jouer, Crédits ASCII, Quitter) et la boucle de partie bornée par static constexpr maxRound, NumberManager gère le tirage inclusif et la validation complète du flux std::cin, et InputManager capture les touches sans Entrée via _getch().",
    technicalHighlights: [
      "Initialisation unique de la graine aléatoire (srand) dans main() et menu persistant (while (true) + system(\"cls\")) permettant de rejouer ou consulter les crédits sans relancer le programme.",
      "Validation complète des entrées dans NumberManager::AskNumber() : boucle de contrôle des bornes [min, max] et récupération propre en cas d'erreur de type via std::cin.clear() et std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n').",
      "Tirage aléatoire inclusif sur l'intervalle complet (min + rand() % (max - min + 1)) et constante compile-time static constexpr int maxRound = 10.",
      "Capture clavier directe via _getch() normalisée avec std::toupper(static_cast<unsigned char>(...)) et dépôt Visual Studio 2026 (.slnx) sous licence Apache 2.0.",
    ],
    codeSample: {
      filename: "NumberManager.cpp & GameManager.cpp",
      language: "cpp",
      caption: "Validation robuste de std::cin dans NumberManager et boucle de partie dans GameManager",
      code: `int NumberManager::GenerateMysterNumber() {
    mysteryNumber = min + (rand() % (max - min + 1));
    return mysteryNumber;
}

int NumberManager::AskNumber() {
    int choice = 0;
    while (true) {
        std::cout << "Veuillez renseigner un nombre entre " << min << " et " << max << " : ";
        if (std::cin >> choice) {
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');
            if (choice >= min && choice <= max) {
                return choice;
            }
        } else {
            std::cin.clear();
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');
        }
    }
}`,
    },
  },
  {
    slug: "pfc",
    title: "PFC — Pierre-Feuille-Ciseaux avec IA adaptative en C++",
    shortTitle: "PFC — IA adaptative",
    category: "C++ & Systèmes",
    year: "2026",
    status: "Terminé",
    primaryTech: "C++20",
    stack: ["C++20", "POO (Managers)", "IA par fréquences", "Validation cin", "conio.h"],
    summary:
      "Pierre-Feuille-Ciseaux en console C++ doté d'une IA qui analyse les habitudes du joueur pour contrer son coup le plus fréquent, avec condition de victoire à 3 points minimum et 2 points d'écart, plus récapitulatif des statistiques de partie.",
    context: "Projet C++ — Architecture modulaire & IA comportementale (Visual Studio 2026)",
    githubUrl: "https://github.com/Logan-FORNIER/PFC",
    specs: [
      { label: "Architecture", value: "3 Managers C++" },
      { label: "Logique IA", value: "Contre fréquentiel (~64 %)" },
      { label: "Victoire", value: "≥ 3 pts et 2 pts d'écart" },
      { label: "Statistiques", value: "V/D/N + coups joués" },
    ],
    problem:
      "Dépasser un bot Pierre-Feuille-Ciseaux purement aléatoire en lui permettant de s'adapter aux biais du joueur tout en conservant une part d'imprévisibilité et des manches serrées.",
    solution:
      "Comptabilisation en continu des coups du joueur (rocks, papers, scissors) dans GameManager : dans ~64 % des tours (rand() % 11 >= 4), GetBotChoice joue le contre du coup majoritaire du joueur, sinon un choix aléatoire ; la partie exige au moins 3 points et 2 points d'avance (abs(scorePlayer - scoreBot) >= 2).",
    technicalHighlights: [
      "IA adaptative GetBotChoice(rocks, papers, scissors) : détecte la tendance dominante du joueur et choisit le contre correspondant, avec ~36 % de jeu aléatoire pour éviter d'être prévisible.",
      "Règle de victoire à 2 points d'écart dès 3 points atteints ((scorePlayer >= 3 || scoreBot >= 3) && abs(scorePlayer - scoreBot) >= 2) et affichage final des statistiques complètes.",
      "Réutilisation de la même architecture modulaire en 3 managers (GameManager, NumberManager avec static constexpr min/max et validation std::cin, InputManager avec _getch()).",
      "Menu persistant (Jouer, Crédits ASCII EL_IKO, Quitter) avec réinitialisation propre des scores et compteurs à chaque nouvelle partie.",
    ],
    codeSample: {
      filename: "GameManager.cpp",
      language: "cpp",
      caption: "IA adaptative par analyse de fréquence des coups du joueur dans GetBotChoice",
      code: `int GameManager::GetBotChoice(int rocks, int papers, int scissors) {
    int botChoice;
    int randomOrNot = rand() % 11;

    if (randomOrNot >= 4) {
        if (rocks > papers && rocks > scissors) {
            botChoice = 2; // Feuille contre Pierre
        } else if (papers > rocks && papers > scissors) {
            botChoice = 3; // Ciseaux contre Feuille
        } else if (scissors > rocks && scissors > papers) {
            botChoice = 1; // Pierre contre Ciseaux
        } else {
            botChoice = (rand() % 3) + 1;
        }
    } else {
        botChoice = (rand() % 3) + 1;
    }
    return botChoice;
}`,
    },
  },
  {
    slug: "wordle",
    title: "Wordle — Jeu de mots en deux passes en C++",
    shortTitle: "Wordle (C++)",
    category: "C++ & Systèmes",
    year: "2026",
    status: "Terminé",
    primaryTech: "C++20",
    stack: ["C++20", "Chaînes C (char[])", "Algorithme 2 passes", "Couleurs ANSI", "conio.h"],
    summary:
      "Implémentation console de Wordle en C++ sur un dictionnaire de 24 mots de longueurs variables (4 à 12 lettres) avec algorithme d'évaluation en deux passes gérant les lettres en double et rendu coloré par codes ANSI.",
    context: "Projet C++ — Manipulation de chaînes C & logique Wordle (Visual Studio 2026)",
    githubUrl: "https://github.com/Logan-FORNIER/Wordle",
    specs: [
      { label: "Dictionnaire", value: "24 mots (4 à 12 lettres)" },
      { label: "Essais max", value: "6 tentatives" },
      { label: "Évaluation", value: "2 passes (doublons gérés)" },
      { label: "Rendu", value: "ANSI Vert / Jaune / Rouge" },
    ],
    problem:
      "Évaluer correctement chaque lettre d'une proposition dans un Wordle (bien placée, mal placée ou absente) sans compter deux fois une lettre déjà consommée, tout en manipulant des chaînes de caractères C brutes de longueurs variables.",
    solution:
      "Copie du mot cible dans un tampon temporaire tempWord[13] et comparaison en deux passes sur un tableau d'états state[] : la première passe marque et consomme les correspondances exactes (Vert), la seconde recherche les lettres présentes à une autre position parmi les lettres restantes (Jaune).",
    technicalHighlights: [
      "Algorithme de comparaison en deux passes garantissant une gestion exacte des doublons : consommation des lettres trouvées dans tempWord ('_') avant de rechercher les lettres mal placées.",
      "Manipulation directe de tableaux de caractères C (char[]) sans std::string : calcul manuel de longueur jusqu'au terminateur '\\0', copie dans tempWord, conversion en majuscules via std::toupper et contrôle de longueur.",
      "Retour visuel immédiat dans la console Windows via séquences d'échappement ANSI (Vert = bien placée, Jaune = mal placée, Rouge = absente).",
      "Menu persistant (GameManager + InputManager via _getch()) avec crédits ASCII EL_IKO et projet Visual Studio 2026 (.slnx) sous licence Apache 2.0.",
    ],
    codeSample: {
      filename: "GameManager.cpp",
      language: "cpp",
      caption: "Évaluation en deux passes gérant les doublons via marquage dans tempWord",
      code: `int state[50] = { 0 };

// Passe 1 : lettres bien placées (Vert = 2)
for (int i = 0; i < wordLenght; i++) {
    if (guess[i] == tempWord[i]) {
        state[i] = 2;
        tempWord[i] = '_';
    }
}

// Passe 2 : lettres présentes ailleurs parmi celles non consommées (Jaune = 1)
for (int i = 0; i < wordLenght; i++) {
    if (state[i] == 2) continue;

    for (int j = 0; j < wordLenght; j++) {
        if (guess[i] == tempWord[j]) {
            state[i] = 1;
            tempWord[j] = '_';
            break;
        }
    }
}`,
    },
  },
  {
    slug: "bots-discord-dpp",
    title: "Bot Discord de test en C++ avec D++",
    shortTitle: "Bot Discord D++",
    category: "C++ & Systèmes",
    year: "2025 — 2026",
    status: "Maintenu",
    primaryTech: "C++ / D++",
    stack: ["C++20", "D++ (libdpp)", "Slash Commands", "Embeds", "API Discord"],
    summary:
      "Bot Discord développé en C++ pour expérimenter la librairie D++ : enregistrement de commandes slash en lot, attribution de rôles avec contrôle de hiérarchie, génération d'embed et écoute des messages.",
    context: "Projet personnel — Prise en main de D++ en C++",
    githubUrl: "https://github.com/Logan-FORNIER/Discord-Bot-C-Test",
    specs: [
      { label: "Librairie", value: "D++ (dpp::cluster)" },
      { label: "Commandes", value: "4 slash commands" },
      { label: "Événements", value: "on_ready / slash / message" },
      { label: "Auth", value: "Variable BOT_TOKEN" },
    ],
    problem:
      "Prendre en main l'API Discord directement en C++ avec la librairie D++ : gérer l'authentification sans exposer le token dans le code, déclarer des commandes slash avec paramètres typés et sécuriser l'attribution de rôles.",
    solution:
      "Initialisation d'un dpp::cluster alimenté par variable d'environnement (BOT_TOKEN), enregistrement groupé sur le serveur via guild_bulk_command_create, contrôle de la hiérarchie des rôles sur /addrole et écoute en temps réel des messages entrants.",
    technicalHighlights: [
      "Lecture sécurisée du jeton BOT_TOKEN via std::getenv avec levée d'exception std::runtime_error si la variable d'environnement est absente.",
      "Déclaration groupée de 4 commandes slash (/ping, /test en message éphémère dpp::m_ephemeral, /presentation avec dpp::embed structuré et /addrole avec options utilisateur et rôle).",
      "Vérification de hiérarchie des rôles dans /addrole : calcule la position maximale des rôles du bot et bloque l'attribution si le rôle cible est au-dessus ou au même niveau.",
      "Traitement des messages via on_message_create : ignore les bots, normalise le contenu en minuscules avec std::transform et répond automatiquement aux salutations.",
    ],
    codeSample: {
      filename: "MyBot.cpp",
      language: "cpp",
      caption: "Commande /addrole : vérification de la hiérarchie des rôles du bot avant attribution via D++",
      code: `if (event.command.get_command_name() == "addrole") {
    dpp::snowflake user_id = std::get<dpp::snowflake>(event.get_parameter("user"));
    dpp::snowflake role_id = std::get<dpp::snowflake>(event.get_parameter("role"));

    dpp::guild* guild = dpp::find_guild(event.command.guild_id);
    if (guild) {
        dpp::role* target_role = dpp::find_role(role_id);
        dpp::guild_member bot_member = guild->members[bot.me.id];

        uint16_t highest_bot_position = 0;
        for (const auto& r_id : bot_member.get_roles()) {
            dpp::role* r = dpp::find_role(r_id);
            if (r && r->position > highest_bot_position) {
                highest_bot_position = r->position;
            }
        }

        if (target_role && target_role->position >= highest_bot_position) {
            event.reply("Impossible d'attribuer ce rôle : il est situé au dessus du rôle du bot");
            return;
        }
        bot.guild_member_add_role(event.command.guild_id, user_id, role_id);
        event.reply("Rôle ajouté avec succès");
    }
}`,
    },
  },
  {
    slug: "windows-console-rpg",
    title: "Windows Console RPG — RPG orienté objet en C++",
    shortTitle: "Windows Console RPG",
    category: "Game Dev",
    year: "2026",
    status: "Terminé",
    primaryTech: "C++20 / POO",
    stack: [
      "C++20",
      "POO (Héritage / Virtuel)",
      "std::unique_ptr",
      "Machine à états",
      "Console Windows",
    ],
    summary:
      "RPG tour par tour en console Windows développé intégralement en solo en C++ orienté objet : 3 classes jouables avec mécaniques propres (Rage, Mana, Lifesteal), exploration par zones à événements aléatoires, combat contre groupes d'ennemis et boss final Empereur Orc.",
    context: "Projet C++ solo — POO & architecture de boucle de jeu (Visual Studio 2026)",
    githubUrl: "https://github.com/Logan-FORNIER/Windows-Console-RPG",
    specs: [
      { label: "Classes jouables", value: "Warrior, Mage, Necromancer" },
      { label: "Ennemis", value: "Goblin, Orc, EmperorOrc" },
      { label: "Architecture", value: "POO + std::unique_ptr" },
      { label: "Boucle de jeu", value: "GameState (6 états)" },
    ],
    problem:
      "Concevoir un RPG console complet et extensible en C++ capable de gérer plusieurs archétypes de héros et d'ennemis aux règles de combat différentes, une boucle d'exploration/combat réactive au clavier et une gestion mémoire sans fuite.",
    solution:
      "Hiérarchie polymorphique autour de la classe abstraite Character (Attack et Block virtuels purs, destructeur virtuel), conteneurs RAII std::vector<std::unique_ptr<Character>> encapsulés dans HeroesManager et EnnemyManager, et machine à états enum class GameState pilotant le menu, l'exploration ZQSD, les combats et les conditions de victoire/défaite.",
    technicalHighlights: [
      "Polymorphisme pur sur Character : Warrior et Orc/EmperorOrc accumulent de la Rage jusqu'à un coup puissant (+8 / +18 dégâts), Mage gère sa jauge de Mana (Boule de feu ou régénération au bâton) et Necromancer draine 30 % des dégâts en PV (lifesteal).",
      "Gestion mémoire moderne RAII via std::make_unique et std::unique_ptr<Character> dans HeroesManager et EnnemyManager, évitant les new/delete manuels.",
      "Boucle de jeu structurée par enum class GameState (Menu, Exploration, Combat, Victory, Defeat, Quit) avec lectures clavier instantanées (_getch) et validation sécurisée des entrées (InputManager::NumberSecurity).",
      "Progression RPG complète : courbe d'XP croissante (nextLevelExperience × 1,5 et Power × 1,05 par niveau), pièces de cuivre, entraînement et soins au village, et boss final Empereur Orc au Temple Ancien.",
    ],
    codeSample: {
      filename: "Character.h & Necromancer.cpp",
      language: "cpp",
      caption: "Interface polymorphique abstraite Character et surcharge Attack avec vol de vie (Necromancer)",
      code: `// Character.h — contrat polymorphique commun aux héros et ennemis
virtual void Attack(Character& target) = 0;
virtual bool Block() = 0;
virtual ~Character() = default;

// Necromancer.cpp — attaque avec lifesteal (30 % des dégâts)
void Necromancer::Attack(Character& target) {
    target.TakeDamage(Power);

    float lifesteal = Power * 0.3f;
    Hp += lifesteal;
    if (Hp > MaxHP) {
        Hp = MaxHP;
    }
}`,
    },
  },
  {
    slug: "the-maze-roblox",
    title: "The Maze (Le labyrinthe) — Projet Roblox Studio",
    shortTitle: "The Maze (Roblox)",
    category: "Game Dev",
    year: "Juil. 2026 — Présent",
    status: "En cours",
    primaryTech: "Roblox Studio",
    stack: ["Roblox Studio", "Game Design", "Intégration", "Luau (assisté IA)"],
    summary:
      "Jeu d'horreur multijoueur publié sur Roblox (Menu + Chapitre 1). Mon rôle porte sur la conception des mécaniques, l'intégration dans Roblox Studio, les tests et la mise en ligne ; les scripts Luau ont été réalisés avec assistance IA (UI et HUD non réalisés par moi).",
    context: "Projet personnel Roblox Studio — Conception, intégration & tests",
    githubUrl: "https://www.roblox.com/games/105209271404283/Le-labyrinthe",
    externalLabel: "Roblox",
    specs: [
      { label: "Plateforme", value: "Roblox Studio (publié)" },
      { label: "Mon rôle", value: "Conception, intégration, tests" },
      { label: "Scripts Luau", value: "Assistés par IA" },
      { label: "Systèmes intégrés", value: "Multi, Maze, IA, Puzzle" },
    ],
    problem:
      "Concevoir, assembler et publier un jeu d'horreur multijoueur jouable sur Roblox reliant un menu de lobbies et un Chapitre 1 complet, tout en découvrant l'écosystème Roblox Studio.",
    solution:
      "Définition des règles de jeu, assemblage des scènes et places (Menu + Chapitre 1), intégration des différents systèmes, tests multijoueur et publication sur Roblox, en utilisant l'IA comme assistance pour générer et ajuster les scripts Luau.",
    technicalHighlights: [
      "Transparence sur la contribution : conception, intégration dans Roblox Studio, tests et publication effectués par moi ; scripts Luau écrits avec assistance IA ; UI et HUD non réalisés par moi.",
      "Place Menu : intégration d'un système de lobbies inter-serveurs permettant aux joueurs de serveurs différents de se rejoindre et de lancer une partie privée.",
      "Place Chapitre 1 : intégration d'un labyrinthe procédural 20×20 avec SafeZones, d'un monstre patrouilleur (Clubfoot, détection vision/ouïe) et d'un puzzle Lights Out 3×3.",
      "Mise en ligne et itérations continues sur Roblox (Le labyrinthe) avec validation en conditions réelles.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? (projects[index - 1] ?? null) : null,
    next: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  };
}
