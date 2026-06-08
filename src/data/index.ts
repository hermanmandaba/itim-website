// src/data/index.ts

export const NAV_LINKS = [
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#workflow",        label: "Workflow" },
  { href: "#apercu",          label: "Aperçu" },
  { href: "#roles",           label: "Rôles" },
  { href: "#technique",       label: "Stack" },
  { href: "#contact",         label: "Contact" },
];

export const STATS = [
  { value: "100%",  label: "Automatisation des délibérations" },
  { value: "0",     label: "Erreur de calcul de moyenne" },
  { value: "3",     label: "Rôles utilisateurs distincts" },
  { value: "∞",     label: "Promotions gérables" },
];

// ── Features ─────────────────────────────────────────────────────────────────
export type Feature = {
  icon: string;
  title: string;
  description: string;
  details: string[];
  badge?: string;
  color: string;
};

export const FEATURES: Feature[] = [
  {
    icon: "🎓",
    title: "Gestion des soutenances",
    description:
      "Planifiez et suivez l'intégralité des soutenances de thèses : affectation des jurys, calendrier, suivi en temps réel du statut de chaque étudiant.",
    details: [
      "Création et édition des sessions de soutenance",
      "Affectation automatique des membres du jury",
      "Suivi du statut par étudiant (en attente, soutenu, ajourné)",
      "Historique complet des sessions passées",
    ],
    color: "#059669",
  },
  {
    icon: "📊",
    title: "Calcul des notes & moyennes",
    description:
      "Saisie des notes par matière, calcul automatique des moyennes pondérées, coefficients configurables selon les filières et niveaux d'études.",
    details: [
      "Saisie multi-matières par promotion",
      "Coefficients personnalisables par filière",
      "Calcul automatique des moyennes générales",
      "Détection des anomalies et alertes",
    ],
    badge: "Core",
    color: "#2A4A7F",
  },
  {
    icon: "⚖️",
    title: "Délibérations automatisées",
    description:
      "Le moteur de délibération applique les règles pédagogiques configurées et génère automatiquement les décisions : admis, ajourné, compensé, redoublant.",
    details: [
      "Règles métier configurables (seuil d'admission, compensation)",
      "Application automatique des décisions",
      "Override manuel avec traçabilité complète",
      "Rapport de délibération exportable PDF",
    ],
    badge: "IA",
    color: "#D97706",
  },
  {
    icon: "👥",
    title: "Gestion des rôles",
    description:
      "Trois niveaux d'accès distincts — Administrateur, Enseignant, Jury — chacun avec des permissions précises pour garantir la confidentialité des données.",
    details: [
      "Administrateur : accès complet + configuration",
      "Enseignant : saisie des notes de ses matières",
      "Jury : consultation + validation des délibérations",
      "Authentification sécurisée JWT",
    ],
    color: "#1E3358",
  },
  {
    icon: "📄",
    title: "Exports & Rapports",
    description:
      "Génération automatique de tous les documents officiels : procès-verbaux de délibération, relevés de notes, listes de résultats, attestations de réussite.",
    details: [
      "PV de délibération au format PDF",
      "Relevés de notes individuels",
      "Tableaux récapitulatifs par promotion",
      "Export Excel pour archivage",
    ],
    color: "#059669",
  },
  {
    icon: "🔍",
    title: "Tableau de bord & Analytics",
    description:
      "Vue d'ensemble en temps réel : taux de réussite par filière, statistiques de soutenance, évolution des performances — tout en un coup d'œil.",
    details: [
      "KPIs en temps réel sur le dashboard",
      "Graphiques de répartition des résultats",
      "Comparatif inter-promotions",
      "Alertes automatiques sur anomalies",
    ],
    color: "#2A4A7F",
  },
];

// ── Workflow ──────────────────────────────────────────────────────────────────
export type WorkflowStep = {
  num: string;
  title: string;
  desc: string;
  actor: string;
  icon: string;
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    num: "01",
    title: "Configuration de la session",
    desc: "L'administrateur crée la session de soutenance, définit les filières concernées, les coefficients et les règles de délibération applicables.",
    actor: "Administrateur",
    icon: "⚙️",
  },
  {
    num: "02",
    title: "Saisie des notes",
    desc: "Chaque enseignant saisit les notes de ses matières pour les étudiants concernés. Le système valide les données et calcule les moyennes en temps réel.",
    actor: "Enseignant",
    icon: "✏️",
  },
  {
    num: "03",
    title: "Composition des jurys",
    desc: "L'administrateur constitue les jurys de soutenance et les assigne aux étudiants selon les filières et les disponibilités des membres.",
    actor: "Administrateur",
    icon: "👥",
  },
  {
    num: "04",
    title: "Session de soutenance",
    desc: "Les jurys accèdent à leur interface dédiée pour suivre les soutenances, noter les présentations et valider les résultats en séance.",
    actor: "Jury",
    icon: "🎤",
  },
  {
    num: "05",
    title: "Délibération automatique",
    desc: "Le moteur de délibération applique les règles configurées et génère automatiquement les décisions pour chaque étudiant.",
    actor: "Système",
    icon: "⚖️",
  },
  {
    num: "06",
    title: "Publication & Exports",
    desc: "L'administrateur valide et publie les résultats. Les PV, relevés de notes et attestations sont générés et disponibles immédiatement.",
    actor: "Administrateur",
    icon: "📄",
  },
];

// ── Tech stack ────────────────────────────────────────────────────────────────
export type TechItem = {
  name: string;
  role: string;
  category: string;
  icon: string;
};

export const TECH_STACK: TechItem[] = [
  { name: "Next.js 14",    role: "Framework React fullstack (App Router)",     category: "Frontend",  icon: "▲" },
  { name: "TypeScript",    role: "Typage statique bout en bout",               category: "Frontend",  icon: "TS" },
  { name: "Tailwind CSS",  role: "Styling utilitaire & design system",         category: "Frontend",  icon: "🎨" },
  { name: "shadcn/ui",     role: "Composants accessibles & personnalisables",  category: "Frontend",  icon: "◻" },
  { name: "Prisma ORM",    role: "ORM type-safe pour la base de données",      category: "Backend",   icon: "◈" },
  { name: "PostgreSQL",    role: "Base de données relationnelle principale",   category: "Backend",   icon: "🐘" },
  { name: "NextAuth.js",   role: "Authentification JWT & gestion sessions",    category: "Backend",   icon: "🔐" },
  { name: "tRPC",          role: "API type-safe entre client et serveur",      category: "Backend",   icon: "⚡" },
  { name: "React PDF",     role: "Génération de documents PDF",                category: "Outils",    icon: "📄" },
  { name: "Zod",           role: "Validation des schémas de données",          category: "Outils",    icon: "✓" },
  { name: "Recharts",      role: "Visualisations & graphiques analytiques",    category: "Outils",    icon: "📊" },
  { name: "Bun",           role: "Runtime & package manager ultra-rapide",     category: "Outils",    icon: "🥟" },
];

// ── Screenshots / Aperçu ──────────────────────────────────────────────────────
export type ScreenItem = {
  title: string;
  desc: string;
  bg: string;
  icon: string;
  wide?: boolean;
};

export const SCREENS: ScreenItem[] = [
  {
    title: "Dashboard principal",
    desc: "Vue d'ensemble des KPIs, sessions actives et alertes en cours.",
    bg: "linear-gradient(135deg, #0F1E3C 0%, #1E3358 50%, #2A4A7F 100%)",
    icon: "📊",
    wide: true,
  },
  {
    title: "Saisie des notes",
    desc: "Interface enseignant pour la saisie et validation des notes par matière.",
    bg: "linear-gradient(135deg, #052e16 0%, #065f46 60%, #059669 100%)",
    icon: "✏️",
  },
  {
    title: "Délibération",
    desc: "Moteur de délibération avec résultats en temps réel.",
    bg: "linear-gradient(135deg, #1c1917 0%, #78350f 60%, #d97706 100%)",
    icon: "⚖️",
  },
  {
    title: "Gestion des jurys",
    desc: "Constitution et affectation des membres de jury.",
    bg: "linear-gradient(135deg, #0F1E3C 0%, #162444 50%, #1E3358 100%)",
    icon: "👥",
    wide: true,
  },
  {
    title: "Export PDF",
    desc: "Génération des PV et relevés de notes officiels.",
    bg: "linear-gradient(135deg, #0c0a09 0%, #3f1f0f 60%, #7c2d12 100%)",
    icon: "📄",
  },
  {
    title: "Analytics",
    desc: "Tableaux de bord statistiques par filière et promotion.",
    bg: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #2A4A7F 100%)",
    icon: "📈",
  },
];

// ── Roles ─────────────────────────────────────────────────────────────────────
export const ROLES = [
  {
    title: "Administrateur",
    icon: "🛡️",
    color: "#0F1E3C",
    accent: "#2A4A7F",
    permissions: [
      "Configuration complète du système",
      "Gestion des utilisateurs & rôles",
      "Création des sessions & filières",
      "Validation & publication des résultats",
      "Accès à tous les rapports & exports",
      "Audit log et traçabilité",
    ],
  },
  {
    title: "Enseignant",
    icon: "🎓",
    color: "#047857",
    accent: "#059669",
    permissions: [
      "Saisie des notes par matière assignée",
      "Consultation de ses propres matières",
      "Modification avant clôture de session",
      "Visualisation des moyennes calculées",
    ],
  },
  {
    title: "Jury",
    icon: "⚖️",
    color: "#92400e",
    accent: "#D97706",
    permissions: [
      "Accès aux dossiers étudiants assignés",
      "Notation de la soutenance orale",
      "Participation à la délibération",
      "Consultation des PV finalisés",
    ],
  },
];

export const MARQUEE_TECH = [
  "Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth",
  "tRPC", "Tailwind CSS", "React PDF", "shadcn/ui", "Zod", "Recharts", "Bun",
];
