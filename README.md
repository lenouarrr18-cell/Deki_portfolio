# Deki Portfolio

Portfolio dynamique de **Manuel Deki** (`@lenouarrr18-cell`) : 9 produits (jeux 3D multijoueurs, apps mobiles Flutter, plateformes web temps réel) présentés avec leurs vraies captures, leur stack et leurs chiffres.

## Fonctionnalités

- **Hero 3D interactif** (Three.js + React Three Fiber), chargé à la demande et désactivé si l'utilisateur préfère réduire les animations.
- **Projets filtrables** par catégorie, recherche par techno (« Flutter », « PSP »…), tri « À la une » ou « Plus récents », animations de mise en page.
- **Fiche détaillée** de chaque projet : galerie, points techniques, métriques, période, commits, liens. Navigation au clavier (← → Échap) et **lien partageable** `#projet/<slug>`.
- **Données GitHub en direct** : étoiles et dernier push des dépôts publics, profil et flux d'activité public (TanStack Query, mis en cache).
- **Parcours** : diagramme de Gantt tiré de l'historique Git réel.
- **Palette de commandes** `Ctrl K` / `⌘ K` (cmdk), **thème clair/sombre** avec View Transitions, défilement fluide (Lenis), barre de progression de lecture.
- Accessible : lien d'évitement, rôles ARIA, `prefers-reduced-motion` respecté.

## Stack

React 19 · TypeScript 7 · Vite 8 · Tailwind CSS 4 · Motion · Three.js / React Three Fiber · TanStack Query · cmdk · Lenis · lucide-react · Vitest · GitHub Actions · GitHub Pages

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vérifie les données (images présentes, dates, champs)
npm run build      # typecheck + build de production dans dist/
```

## Modifier le contenu

| Fichier | Contenu |
|---|---|
| `src/data/profile.ts` | Nom, rôle, accroche, liens (ajoute LinkedIn, e-mail pro… dans `socials`) |
| `src/data/projects.ts` | Les projets : textes, stack, métriques, statut, images |
| `src/data/skills.ts` | Compétences par domaine |
| `public/projects/<projet>/` | Captures en WebP |

## Mise en ligne (GitHub Pages)

Le workflow `.github/workflows/deploy.yml` lance les tests et le build à chaque push. Il publie le site quand la branche est `main`.

1. Fusionner cette branche dans `main`.
2. Dans le dépôt : **Settings › Pages › Build and deployment › Source : GitHub Actions**.
3. Le site est servi sur `https://lenouarrr18-cell.github.io/Deki_portfolio/`.
