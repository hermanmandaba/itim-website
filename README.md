# ITIM — Thesis Defense Management System

Site vitrine de l'application web de gestion des soutenances de thèses pour l'**ITIM** (Institut des Technologies de l'Information et de Management).

## Stack

| Technologie    | Version | Rôle |
|---|---|---|
| **Next.js**    | 15 (App Router) | Framework React fullstack |
| **TypeScript** | 5 | Typage statique |
| **Tailwind CSS** | 3 | Styling utilitaire |
| **Bun** | latest | Runtime & package manager |

## Démarrage

```bash
bun install
bun dev          # → http://localhost:3000
bun run build    # Build de production
bun start        # Serveur de production
```

## Sections du site

| Section | Description |
|---|---|
| **Hero** | Présentation de l'application + stats clés |
| **Fonctionnalités** | 6 modules détaillés avec listes de détails |
| **Workflow** | 6 étapes du processus bout en bout |
| **Aperçu** | Mockups des vues principales |
| **Rôles** | 3 niveaux d'accès (Admin / Enseignant / Jury) |
| **Stack technique** | Technologies utilisées par catégorie |
| **Contact** | Formulaire de demande de démo |

## Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css        ← Libre Baskerville + DM Sans
├── components/
│   ├── layout/            ← Navbar, Footer
│   ├── sections/          ← 8 sections de page
│   └── ui/                ← Reveal, Badge, SectionLabel
├── data/index.ts          ← Contenu centralisé
└── lib/useScrollAnimation.ts
```

## Personnalisation

Tout le contenu (features, workflow, stack, rôles…) est dans `src/data/index.ts`.  
Palette de couleurs dans `tailwind.config.ts` (navy / emerald / ivory).

## Déploiement

```bash
bunx vercel    # Déploiement Vercel en une commande
```
