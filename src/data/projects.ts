export type Category = 'game' | 'mobile' | 'web'

export type Status = 'live' | 'beta' | 'build' | 'concept'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  slug: string
  title: string
  /** Nom du dépôt GitHub (sans propriétaire). */
  repo: string
  /** Dépôts liés (portage, version iPhone, pages légales…). */
  relatedRepos?: string[]
  private: boolean
  tagline: string
  description: string
  category: Category
  platforms: string[]
  status: Status
  version: string
  /** Mois de démarrage et dernière mise à jour connue (ISO). */
  started: string
  updated: string
  /** Commits mesurés sur la branche de travail principale. */
  commits: number
  stack: string[]
  highlights: string[]
  metrics: { value: string; label: string }[]
  accent: string
  cover?: string
  gallery?: string[]
  icon?: string
  emoji: string
  featured?: boolean
  links?: ProjectLink[]
}

export const GITHUB_USER = 'lenouarrr18-cell'

export const categories: Record<Category, string> = {
  game: 'Jeux vidéo',
  mobile: 'Apps mobiles',
  web: 'Web & SaaS',
}

export const statuses: Record<Status, { label: string; tone: string }> = {
  live: { label: 'En production', tone: 'emerald' },
  beta: { label: 'Bêta jouable', tone: 'sky' },
  build: { label: 'En développement', tone: 'amber' },
  concept: { label: 'Pré-production', tone: 'violet' },
}

export const projects: Project[] = [
  {
    slug: 'dekizone',
    title: 'Dekizone: The Final Battle',
    repo: 'Warzone-Lord-Duty-calls-you-',
    private: false,
    tagline: 'Shooter 3D multijoueur cross-play, directement dans le navigateur.',
    description:
      "FPS en ligne PC / Android / iPhone construit autour d'une mécanique originale, la Seigneurie : reste seul sur le trône de la forteresse pour gagner du tribut, pendant que tout le monde voit ta couronne. Serveur temps réel faisant autorité, battle royale, escouades, véhicules pilotables et assets 3D produits par script dans Blender.",
    category: 'game',
    platforms: ['Web', 'PC', 'Android', 'iOS'],
    status: 'beta',
    version: 'v1.3',
    started: '2026-12-10',
    updated: '2026-12-12',
    commits: 17,
    stack: ['Three.js', 'WebSocket', 'Node.js', 'PostgreSQL', 'esbuild', 'Blender (Python)', 'glTF / meshopt', 'Postprocessing · N8AO', 'PWA', 'Render'],
    highlights: [
      'Serveur autoritaire avec compensation de latence : les tirs restent justes malgré le ping',
      '6 modes : Potes contre bots, Équipes, Chacun pour soi, Battle Royale, escouades, Duel classé',
      'Comptes (scrypt, anti-bruteforce), XP calculée côté serveur, classement mondial et amis',
      'Quads pilotables, destruction, conduite arcade ; soldats, armes et véhicules générés dans Blender',
      'Musique générée en direct, audio spatialisé des pas, commandes tactiles et aide à la visée',
    ],
    metrics: [
      { value: '6', label: 'modes de jeu' },
      { value: '3', label: 'plateformes' },
      { value: '13', label: 'versions' },
    ],
    accent: '#f5b83d',
    cover: 'projects/dekizone/cover.webp',
    gallery: ['projects/dekizone/menu.webp'],
    icon: 'projects/dekizone/icon.webp',
    emoji: '👑',
    featured: true,
  },
  {
    slug: 'deki-football-street',
    title: 'Deki Football Street',
    repo: 'Deki-Football-street',
    private: false,
    tagline: 'Football de rue africain en 3D, codé en C pour la PSP.',
    description:
      "Homebrew PSP (EBOOT.PBP) jouable sur console ou dans l'émulateur PPSSPP. Moteur 3D maison sur le GE de la PSP avec skinning matériel, corps humains MakeHuman préparés dans Blender, IA tactique, carrières joueur et manager, présentation façon télé et multijoueur ad hoc en lockstep déterministe.",
    category: 'game',
    platforms: ['PSP', 'PPSSPP (Android, PC)'],
    status: 'beta',
    version: 'v12.0',
    started: '2026-12-04',
    updated: '2026-12-12',
    commits: 59,
    stack: ['C', 'PSPSDK', 'CMake', 'GE hardware skinning', 'Blender · Cycles', 'MakeHuman (CC0)', 'clang-tidy', 'GitHub Actions'],
    highlights: [
      'Simulation à pas fixe et multijoueur ad hoc en lockstep déterministe avec détection de désynchronisation',
      "IA tactique mesurée sur des centaines de matchs simulés (passes réussies de 30 % à 80 %)",
      'Carrières : monde persistant de 40 clubs en 5 divisions, mercato, presse, Ballon d’Or',
      'Présentation télé : tunnel, ralentis multi-angles, cérémonie du trophée en 3D',
      'CI : tests sur PC, analyse statique clang-tidy, release automatique sur tag',
    ],
    metrics: [
      { value: '59', label: 'commits' },
      { value: '40', label: 'clubs simulés' },
      { value: '80+', label: 'fichiers C' },
    ],
    accent: '#e2763a',
    cover: 'projects/football/cover.webp',
    gallery: ['projects/football/urbain.webp', 'projects/football/menu.webp', 'projects/football/visages.webp'],
    emoji: '⚽',
    featured: true,
  },
  {
    slug: 'assise',
    title: 'Assise · Gestion de briqueterie',
    repo: 'App-gestion-de-briques-',
    private: true,
    tagline: "ERP temps réel d'une fabrique de briques à Abidjan : achats, production, ventes, livraisons.",
    description:
      "Plateforme web installable pour le gérant, la production, les commerciaux et les chauffeurs. Tout se met à jour en direct chez tous les utilisateurs. Elle fonctionne hors ligne avec synchronisation idempotente, suit les camions par GPS, génère factures et bulletins de paie en PDF, et propose un espace client avec programme de fidélité.",
    category: 'web',
    platforms: ['Web', 'PWA', 'Android'],
    status: 'live',
    version: 'v1.2',
    started: '2026-12-13',
    updated: '2026-12-13',
    commits: 17,
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Radix UI', 'TanStack Query', 'Recharts', 'Leaflet', 'Express', 'SQLite (node:sqlite)', 'PDFKit', 'Web Push', 'Workbox', 'Docker', 'Caddy'],
    highlights: [
      '20+ modules : tableau de bord, production avec recettes, stocks, commandes, encaissements, finances, paie…',
      'Temps réel : chaque production, livraison ou paiement apparaît instantanément chez tous',
      'Hors ligne : actions de terrain mises en file puis rejouées sans doublon (idempotence)',
      'Suivi GPS des camions (Leaflet) et lien de suivi partagé avec le client',
      'Prévisions de rupture, réapprovisionnement automatique, alertes saison des pluies',
      '5 rôles avec permissions fines, déploiement Docker + Caddy ou Render',
    ],
    metrics: [
      { value: '20+', label: 'modules métier' },
      { value: '5', label: 'rôles' },
      { value: '17', label: 'commits en 1 jour' },
    ],
    accent: '#c2512a',
    cover: 'projects/assise/cover.webp',
    gallery: ['projects/assise/commander.webp'],
    icon: 'projects/assise/icon.webp',
    emoji: '🧱',
    featured: true,
  },
  {
    slug: 'dasom-group',
    title: 'Dasom Group',
    repo: 'Dasom-Group-services-',
    private: true,
    tagline: "Réservation en ligne et gestion des interventions d'une entreprise de nettoyage à Abidjan.",
    description:
      "Plateforme Next.js 16 complète pour un client réel : site vitrine, tunnel de réservation en 4 étapes avec prix estimé et créneaux disponibles en direct, espace client, application mobile pour les agents sur le terrain et back-office (affectation, planning, zones tarifées, devis, journal d'audit). Sécurité de niveau production : Argon2id, double authentification, CSP, limitation de débit.",
    category: 'web',
    platforms: ['Web', 'PWA'],
    status: 'live',
    version: 'v0.1',
    started: '2026-12-15',
    updated: '2026-12-17',
    commits: 18,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Radix UI', 'Motion', 'Better Auth', 'Drizzle ORM', 'PostgreSQL 17', 'Zod 4', 'Vitest', 'Playwright', 'Docker', 'Vercel + Neon', 'GitHub Actions'],
    highlights: [
      'Tunnel de réservation en 4 étapes : prix et durée estimés en direct, créneaux réellement disponibles, compte créé sans quitter le tunnel',
      '4 espaces : site vitrine, client (suivi, annulation, avis), agent mobile (itinéraire, statuts terrain), administration',
      'Back-office : affectation des agents, prix définitif, services et tarifs, 12 communes avec frais de déplacement, journal d’audit',
      'Sécurité : Argon2id, 2FA, rôles, limitation de débit, Content-Security-Policy',
      'Partial Prerendering et Server Actions, e-mails transactionnels (Resend ou SMTP)',
      'CI : lint, typecheck, tests unitaires, build et tests de bout en bout Playwright sur desktop et mobile',
    ],
    metrics: [
      { value: '12', label: 'prestations' },
      { value: '4', label: 'espaces utilisateurs' },
      { value: '34', label: 'tests auto.' },
    ],
    accent: '#f6b819',
    cover: 'projects/dasom/cover.webp',
    gallery: ['projects/dasom/reserver.webp', 'projects/dasom/admin.webp'],
    icon: 'projects/dasom/icon.webp',
    emoji: '✨',
    featured: true,
  },
  {
    slug: 'club-owner',
    title: 'Club Owner',
    repo: 'club-owner',
    relatedRepos: ['lenouarrr18-cell.github.io'],
    private: true,
    tagline: 'Deviens président de club : fonde ton équipe et vise la Coupe du monde des clubs.',
    description:
      "Jeu mobile de gestion de club de football en Flutter. Staff complet, mercato mondial, stade modulaire, sponsors, supporters et réseau social, simulation de match et monde vivant où les autres championnats tournent en parallèle. Backend PostgreSQL avec matchmaking, classements et invitations, déployé sur Cloud Run.",
    category: 'mobile',
    platforms: ['Android', 'iOS'],
    status: 'build',
    version: 'v1',
    started: '2026-11-14',
    updated: '2026-12-02',
    commits: 100,
    stack: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Flame', 'Firebase Auth', 'Cloud Firestore', 'PostgreSQL', 'Docker', 'Cloud Run', 'AdMob', 'In-App Purchase', 'GitHub Actions'],
    highlights: [
      'Moteur de simulation de match et de calendrier en Dart pur, testé indépendamment de l’UI',
      'Monde vivant : toutes les divisions du pays + 5 championnats étrangers simulés',
      'Palmarès complet : Ballon d’or, Soulier d’or, Kopa, Yachine, GOAT',
      'API HTTP sécurisée : comptes, clubs, invitations, matchmaking, sauvegardes planifiées',
      'Pages légales (confidentialité, CGU FR/EN) publiées sur GitHub Pages',
    ],
    metrics: [
      { value: '6', label: 'championnats simulés' },
      { value: '7/7', label: 'étapes backend' },
      { value: '100', label: 'commits' },
    ],
    accent: '#2fbf7a',
    icon: 'projects/clubowner/icon.webp',
    emoji: '🏟️',
    links: [{ label: 'Pages légales', url: 'https://lenouarrr18-cell.github.io/club-owner/' }],
  },
  {
    slug: 'big-boss',
    title: 'Big Boss : Business Empire',
    repo: 'big_boss',
    private: true,
    tagline: 'Tycoon mobile : du kiosque de Yopougon jusqu’à New York.',
    description:
      "Jeu de gestion d'empire en Flutter : ville vivante avec cycle jour/nuit réel, histoire en 9 chapitres à choix moraux, conglomérat de 10 industries, bourse, banque et immobilier. Live-ops complètes avec Remote Config, Pass de saison, festivals et anti-triche via Cloud Functions.",
    category: 'mobile',
    platforms: ['Android', 'iOS'],
    status: 'beta',
    version: 'v0.4',
    started: '2026-11-22',
    updated: '2026-11-24',
    commits: 1,
    stack: ['Flutter', 'Dart', 'Firebase (Auth, Firestore, Analytics)', 'Remote Config', 'Cloud Functions', 'AdMob + UMP (RGPD)', 'In-App Purchase', 'Codemagic', 'GitHub Actions'],
    highlights: [
      '5 ères et une quinzaine de villes, de Yopougon à Dakar, Lagos, Paris, Dubaï et New York',
      'Bourse (10 actifs, dividendes), banque et note de crédit, immobilier, entrée en bourse',
      'Live-ops : Pass de saison 30 paliers, festival du week-end, événements du calendrier réel',
      'Sauvegarde cloud avec résolution de conflit entre deux téléphones, horloge serveur anti-triche',
      'Build Android signé (AAB) sur GitHub Actions, build iOS sur Codemagic',
    ],
    metrics: [
      { value: '9', label: 'chapitres d’histoire' },
      { value: '10', label: 'industries' },
      { value: '2', label: 'langues' },
    ],
    accent: '#e9c46a',
    emoji: '💼',
  },
  {
    slug: 'dofl',
    title: 'DOFL · Deki Open Fight Legend',
    repo: 'Deki-open-fight-legend',
    relatedRepos: ['Dofl001'],
    private: true,
    tagline: 'Shooter 2D en jetpack sur les toits d’Abidjan.',
    description:
      "Jeu de tir 2D nerveux en Canvas et JavaScript pur, empaqueté pour Android (coque Flutter) et pour iPhone (PWA hors ligne sur GitHub Pages). 6 modes, 3 cartes, 8 armes au nom bien ivoirien, bots en 3 niveaux, Pass de saison et cosmétiques Wax et Kente, sans pay-to-win.",
    category: 'game',
    platforms: ['Android', 'iOS (PWA)', 'Web'],
    status: 'beta',
    version: 'v0.6',
    started: '2026-11-29',
    updated: '2026-11-30',
    commits: 19,
    stack: ['JavaScript', 'Canvas 2D', 'Web Audio', 'Service Worker', 'Flutter WebView', 'GitHub Actions (APK + IPA)', 'GitHub Pages'],
    highlights: [
      '6 modes : Chacun pour soi, Équipes 4v4, Capture du drapeau, Survie, Entraînement, Tutoriel',
      'Doubles joysticks tactiles repositionnables, bots en 3 niveaux',
      'Progression complète : niveaux, Pass, missions du jour, rangs de Bronze à Légende',
      'Pipeline CI : APK Android et IPA iOS non signée construits automatiquement',
      'Fiche Play Store, bannière et captures prêtes pour la publication',
    ],
    metrics: [
      { value: '6', label: 'modes' },
      { value: '8', label: 'armes' },
      { value: '2', label: 'langues' },
    ],
    accent: '#ff8a3d',
    cover: 'projects/dofl/cover.webp',
    gallery: ['projects/dofl/c2.webp', 'projects/dofl/c3.webp', 'projects/dofl/feature.webp'],
    icon: 'projects/dofl/icon.webp',
    emoji: '🚀',
    featured: true,
    links: [{ label: 'Version iPhone (Dofl001)', url: 'https://github.com/lenouarrr18-cell/Dofl001' }],
  },
  {
    slug: 'il-mio-rosario',
    title: 'Il mio Rosario',
    repo: 'Il-mio-rosario-',
    private: true,
    tagline: 'Chapelet, rosaire et Angélus, discrets et hors ligne.',
    description:
      "Application de prière en Flutter : chapelet animé grain par grain, mode Poche écran noir avec vibrations, mystères du jour et temps liturgique automatiques, rappels de l'Angélus. Prières en français, italien, anglais et latin. Sans compte, sans publicité, sans connexion.",
    category: 'mobile',
    platforms: ['Android', 'iOS', 'Web (PWA)'],
    status: 'live',
    version: 'v1.0',
    started: '2026-12-01',
    updated: '2026-12-05',
    commits: 16,
    stack: ['Flutter', 'Dart', 'Riverpod 3', 'go_router', 'Notifications locales', 'Wakelock', 'intl / l10n', 'Cloudflare Pages', 'GitHub Actions'],
    highlights: [
      'Chapelet complet animé : une lumière glisse de grain en grain',
      'Mode Poche : un tap = un grain, vibrations distinctes, écran noir qui reste allumé',
      'Contenu structuré en JSON, 4 langues de prière, 3 langues d’interface',
      'Releases automatiques : APK Android, IPA, version web sur Cloudflare Pages',
    ],
    metrics: [
      { value: '7', label: 'dévotions' },
      { value: '4', label: 'langues' },
      { value: '0', label: 'pub, 0 compte' },
    ],
    accent: '#7aa2ff',
    icon: 'projects/rosario/icon.webp',
    cover: 'projects/rosario/splash.webp',
    emoji: '📿',
  },
  {
    slug: 'ska-clean',
    title: 'SK’A Clean',
    repo: 'Dofl',
    private: false,
    tagline: 'Plateforme de réservation pour une entreprise de nettoyage au Québec.',
    description:
      "Site client et back-office en Next.js 15 : réservation en ligne avec disponibilités réelles, 7 types de services (résidentiel, Airbnb, chalet, bureaux…), espace d'administration sécurisé et tâche quotidienne de rétention des données. Base Supabase avec règles RLS et réservation atomique contre la surréservation.",
    category: 'web',
    platforms: ['Web'],
    status: 'live',
    version: 'v0.1',
    started: '2026-12-01',
    updated: '2026-12-01',
    commits: 2,
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase (Postgres + RLS)', 'Zod', 'Vitest', 'Vercel Cron', 'GitHub Actions'],
    highlights: [
      'Réservation en ligne avec calcul des disponibilités et capacité verrouillée en SQL',
      'Back-office : réservations, paramètres, authentification Supabase réservée à la gestionnaire',
      'Conformité : politique de confidentialité, conditions, purge automatique après 24 mois',
      'SEO : sitemap et robots générés, CI typecheck + tests + build à chaque push',
    ],
    metrics: [
      { value: '7', label: 'services' },
      { value: '4', label: 'migrations SQL' },
      { value: '3', label: 'étapes CI' },
    ],
    accent: '#3ec6c1',
    cover: 'projects/skaclean/hero.webp',
    icon: 'projects/skaclean/logo.webp',
    emoji: '🧽',
  },
  {
    slug: 'clash-of-empires',
    title: 'Clash of Empires',
    repo: 'clash-of-empires-',
    private: true,
    tagline: 'Jeu de stratégie mobile inspiré des empires africains, en pré-production.',
    description:
      "Phase 0 menée comme un studio : game design document, 4 décisions d'architecture (ADR), schéma de données, bible artistique, quêtes du griot, références culturelles sourcées et économie chiffrée validée par un simulateur Python, avant d'écrire une ligne de code de jeu.",
    category: 'game',
    platforms: ['Android', 'iOS (plus tard)'],
    status: 'concept',
    version: 'Phase 0A',
    started: '2026-11-30',
    updated: '2026-11-30',
    commits: 6,
    stack: ['Game Design Document', 'ADR', 'Python (simulation économique)', 'UX flows', 'Art bible'],
    highlights: [
      'Architecture de commandes et combat déterministe documentés (ADR-001 à 004)',
      'Économie modélisée et équilibrée par simulation avant le prototype',
      'Tutoriel des 15 premières minutes, parcours UX et maquettes filaires',
      'Périmètre prototype hors ligne vs MVP clairement séparé',
    ],
    metrics: [
      { value: '19', label: 'documents' },
      { value: '4', label: 'ADR' },
      { value: '1', label: 'simulateur' },
    ],
    accent: '#a78bfa',
    emoji: '🛡️',
  },
]

export const totals = {
  projects: projects.length,
  repos: 13,
  games: projects.filter((p) => p.category === 'game').length,
  commits: projects.reduce((n, p) => n + p.commits, 0),
  platforms: new Set(projects.flatMap((p) => p.platforms.map((x) => x.split(' ')[0]))).size,
}
