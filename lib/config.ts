export const siteConfig = {
  name: "ClinicFlow",
  description:
    "La solution tout-en-un pour gérer votre cabinet médical en toute simplicité. Prenez rendez-vous, gérez les dossiers patients et plus encore.",
  mainNav: [
    {
      title: "Accueil",
      href: "/",
    },
    {
      title: "Fonctionnalités",
      href: "#features",
    },
    {
      title: "Tarifs",
      href: "/pricing",
    },
    {
      title: "À propos",
      href: "/about",
    },
    {
      title: "Blog",
      href: "/blog",
    },
    {
      title: "Contact",
      href: "/contact",
    },
  ],
  pricingPlans: [
    {
      name: "Starter",
      price: "49",
      period: "mois",
      description: "Parfait pour les professionnels indépendants",
      features: [
        "Jusqu'à 100 patients",
        "Gestion des rendez-vous",
        "Dossiers patients illimités",
        "Facturation de base",
        "Support par email",
      ],
      cta: "Commencer l'essai",
      featured: false,
    },
    {
      name: "Professionnel",
      price: "99",
      period: "mois",
      description: "Idéal pour les petits cabinets",
      features: [
        "Jusqu'à 500 patients",
        "Tout dans Starter",
        "Télémédecine intégrée",
        "Rapports avancés",
        "Support prioritaire",
        "Formation en ligne",
      ],
      cta: "Essai gratuit",
      featured: true,
    },
    {
      name: "Entreprise",
      price: "199",
      period: "mois",
      description: "Pour les grands établissements",
      features: [
        "Patients illimités",
        "Tout dans Professionnel",
        "Gestion multi-utilisateurs",
        "API personnalisée",
        "Support 24/7",
        "Accompagnement personnalisé",
      ],
      cta: "Nous contacter",
      featured: false,
    },
  ],
  features: [
    {
      title: "Prise de rendez-vous en ligne",
      description:
        "Permettez à vos patients de prendre rendez-vous 24/7 depuis votre site web ou l'application mobile.",
      icon: "Calendar",
    },
    {
      title: "Gestion des dossiers patients",
      description:
        "Stockez et gérez les dossiers médicaux de manière sécurisée et conforme au RGPD.",
      icon: "Folder",
    },
    {
      title: "Facturation et paiements",
      description:
        "Générez des factures, gérez les remboursements et suivez les paiements en temps réel.",
      icon: "CreditCard",
    },
    {
      title: "Télémédecine intégrée",
      description:
        "Effectuez des consultations à distance via une solution sécurisée et conforme à la réglementation.",
      icon: "Video",
    },
    {
      title: "Gestion du stock",
      description:
        "Suivez votre inventaire de médicaments et de fournitures médicales.",
      icon: "Package",
    },
    {
      title: "Rapports et analyses",
      description:
        "Générez des rapports détaillés sur l'activité de votre cabinet.",
      icon: "BarChart",
    },
  ],
  faqs: [
    {
      question: "Puis-je essayer ClinicFlow gratuitement ?",
      answer:
        "Oui, nous offrons un essai gratuit de 14 jours sans carte de crédit requise. Vous pouvez annuler à tout moment.",
    },
    {
      question: "Quelle est la politique d'annulation ?",
      answer:
        "Vous pouvez annuler votre abonnement à tout moment. Aucun remboursement n'est effectué pour la période en cours, mais vous conservez l'accès jusqu'à la fin de la période payée.",
    },
    {
      question: "Comment fonctionne la migration de mes données ?",
      answer:
        "Notre équipe vous accompagne pour importer vos données existantes depuis votre ancien logiciel vers ClinicFlow.",
    },
    {
      question: "Est-ce conforme au RGPD ?",
      answer:
        "Absolument. Nous respectons les normes les plus strictes en matière de protection des données de santé (HDS).",
    },
    {
      question: "Proposez-vous une formation ?",
      answer:
        "Oui, nous proposons des sessions de formation en ligne et une documentation complète pour vous aider à prendre en main l'outil.",
    },
    {
      question: "Quel support est inclus ?",
      answer:
        "Tous nos plans incluent un support par email. Les plans Professionnel et Entreprise bénéficient d'un support prioritaire et téléphonique.",
    },
  ],
  testimonials: [
    {
      name: "Dr. Sophie Martin",
      role: "Médecin généraliste",
      content:
        "ClinicFlow a transformé la gestion de mon cabinet. Tout est plus simple, plus rapide et mes patients adorent l'expérience de prise de rendez-vous en ligne.",
      avatar: "/avatars/01.png",
    },
    {
      name: "Dr. Thomas Leroy",
      role: "Dentiste",
      content:
        "La gestion des dossiers patients est intuitive et complète. Je gagne au moins 2 heures par jour depuis que j'utilise ClinicFlow.",
      avatar: "/avatars/02.png",
    },
    {
      name: "Dr. Julie Bernard",
      role: "Kinésithérapeute",
      content:
        "La fonctionnalité de télémédecine est exceptionnelle. Je peux maintenant proposer des consultations à distance à mes patients sans difficulté.",
      avatar: "/avatars/03.png",
    },
  ],
  dashboardNav: [
    {
      title: "Tableau de bord",
      href: "/dashboard",
      icon: "LayoutDashboard",
    },
    {
      title: "Patients",
      href: "/patients",
      icon: "Users",
    },
    {
      title: "Rendez-vous",
      href: "/appointments",
      icon: "Calendar",
    },
    {
      title: "Ordonnances",
      href: "/prescriptions",
      icon: "FileText",
    },
    {
      title: "Facturation",
      href: "/billing",
      icon: "CreditCard",
    },
    {
      title: "Télémédecine",
      href: "/telemedicine",
      icon: "Video",
    },
    {
      title: "Analytiques",
      href: "/analytics",
      icon: "BarChart",
    },
    {
      title: "Stock",
      href: "/inventory",
      icon: "Package",
    },
    {
      title: "Paramètres",
      href: "/settings",
      icon: "Settings",
    },
  ],
  userNav: [
    {
      title: "Profil",
      href: "/profile",
    },
    {
      title: "Paramètres",
      href: "/settings",
    },
    {
      title: "Déconnexion",
      href: "/logout",
    },
  ],
}

export type SiteConfig = typeof siteConfig
